"use client"

import { ArrowLeftIcon, ArrowRightIcon, LockIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState, type FormEvent } from "react"

import { Artwork } from "@/components/artwork"
import { Logo } from "@/components/brand-icons"
import { ChoiceGroup } from "@/components/choice-group"
import type { Step } from "@/components/step-list"
import { StepOverview } from "@/components/step-overview"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { WorkspacePreview } from "@/components/workspace-preview"
import { countries } from "@/lib/countries"
import { companySizes, customerTypes, industries, reasons, roles, sources, starterQuestions, type IndustryId } from "@/lib/onboarding"
import { useSetup } from "@/lib/setup-store"

const titles = ["Your business", "Your customers", "Your profile"]

const optional = <span className="font-normal text-muted-foreground">(optional)</span>

/**
 * The three steps between creating an account and Home. They ask what
 * respond.io's live trial asks, in its order, with plain words instead of
 * "Organization" and optional fields marked. Pressing Continue too early goes to
 * the first unanswered question and outlines it.
 */
export function WelcomeScreen() {
  const router = useRouter()
  const { state, ready, setCompany, updateProfile, goToWelcomeStep, finishWelcome } = useSetup()
  const { account, profile, welcomeStep: step } = state
  const heading = useRef<HTMLHeadingElement>(null)
  const shown = useRef(step)
  const [pressedOn, setPressedOn] = useState<string | null>(null)

  useEffect(() => {
    if (ready && !account) router.replace("/signup")
  }, [ready, account, router])

  // A new question moves focus with it. The first render leaves focus alone.
  useEffect(() => {
    if (!ready || shown.current === step) return
    shown.current = step
    heading.current?.focus()
  }, [ready, step])

  if (!ready || !account) return null

  const company = account.company
  const phoneDigits = profile.phone.replace(/\D/g, "").length
  const steps: Step[] = titles.map((title, i) => ({
    id: title,
    title,
    status: i < step ? "done" : i === step ? "in-progress" : "not-started",
  }))

  const questions = [
    {
      title: "Tell us about your business",
      text: "Customers see the name. You can change it later.",
      missing: !company.trim()
        ? { id: "company", text: "Add your business name" }
        : !profile.industry
          ? { id: "industry", text: "Choose your industry" }
          : profile.industry === "other" && !profile.otherIndustry.trim()
            ? { id: "other-industry", text: "Say what your industry is" }
            : !profile.size
              ? { id: "size", text: "Pick how many people work there" }
              : null,
    },
    {
      title: "Tell us about your customers",
      text: "Your AI Agent starts with questions that fit.",
      missing: !profile.customers
        ? { id: "customers", text: "Pick who your customers are" }
        : !profile.reasons.length
          ? { id: "reasons", text: "Pick at least one reason" }
          : profile.reasons.includes("other") && !profile.otherReason.trim()
            ? { id: "other-reason", text: "Say what the other reason is" }
            : null,
    },
    {
      title: `Last one, ${account.name.split(" ")[0]}`,
      text: "A little about you, then you are in.",
      missing: !profile.role
        ? { id: "role", text: "Choose your role" }
        : phoneDigits > 0 && phoneDigits < 7
          ? { id: "phone", text: "That phone number is too short. Fix it or clear it." }
          : null,
    },
  ]
  const q = questions[step]
  const last = step === questions.length - 1
  /** The question Continue was pressed on too early. Answering it clears the outline. */
  const invalid = (id: string) => (pressedOn === id && q.missing?.id === id) || undefined

  function next() {
    if (last) {
      finishWelcome()
      router.push("/get-started")
    } else goToWelcomeStep(step + 1)
  }
  function submit(e: FormEvent) {
    e.preventDefault()
    if (!q.missing) {
      setPressedOn(null)
      return next()
    }
    setPressedOn(q.missing.id)
    const target = document.getElementById(q.missing.id)
    ;(target?.querySelector("input") ?? target)?.focus()
  }

  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <main className="flex flex-col gap-6 px-page pt-6 pb-2 md:px-page-md">
        <Logo />
        <form onSubmit={submit} noValidate className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 lg:pt-[2vh]">
          <StepOverview steps={steps} label="Account setup steps" />
          {/* Holds the tallest step, so an extra field never pushes the buttons. */}
          <div key={step} className="flex min-h-(--questions-height) animate-rise flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h1 ref={heading} tabIndex={-1} className="text-3xl leading-tight font-semibold tracking-tight outline-none">
                {q.title}
              </h1>
              <p className="text-muted-foreground">{q.text}</p>
            </div>

            {step === 0 && (
              <FieldGroup>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="company">Business name</FieldLabel>
                    <Input id="company" aria-invalid={invalid("company")} autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="website">Website {optional}</FieldLabel>
                    <Input id="website" type="url" inputMode="url" autoComplete="url" placeholder="www.example.com" value={profile.website} onChange={(e) => updateProfile({ website: e.target.value })} />
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="industry">Industry</FieldLabel>
                  <NativeSelect id="industry" aria-invalid={invalid("industry")} value={profile.industry ?? ""} onChange={(e) => updateProfile({ industry: e.target.value as IndustryId })}>
                    <NativeSelectOption value="" disabled>Choose one</NativeSelectOption>
                    {industries.map((i) => (
                      <NativeSelectOption key={i.id} value={i.id}>{i.label}</NativeSelectOption>
                    ))}
                  </NativeSelect>
                </Field>
                {profile.industry === "other" && (
                  <Field>
                    <FieldLabel htmlFor="other-industry">What is your industry?</FieldLabel>
                    <Input id="other-industry" aria-invalid={invalid("other-industry")} value={profile.otherIndustry} onChange={(e) => updateProfile({ otherIndustry: e.target.value })} />
                  </Field>
                )}
                <ChoiceGroup
                  id="size"
                  invalid={invalid("size")}
                  legend="How many people work there?"
                  columns={3}
                  options={companySizes.map((s) => ({ value: s, label: s }))}
                  value={profile.size ? [profile.size] : []}
                  onValueChange={([size]) => updateProfile({ size })}
                />
              </FieldGroup>
            )}
            {step === 1 && (
              <FieldGroup>
                <ChoiceGroup
                  id="customers"
                  invalid={invalid("customers")}
                  legend="Who are your main customers?"
                  columns={3}
                  options={customerTypes.map((c) => ({ value: c.id, label: c.label }))}
                  value={profile.customers ? [profile.customers] : []}
                  onValueChange={([customers]) => updateProfile({ customers })}
                />
                <ChoiceGroup
                  id="reasons"
                  invalid={invalid("reasons")}
                  legend="Why do you chat with customers? Pick all that fit."
                  multiple
                  options={reasons.map((r) => ({ value: r.id, label: r.label }))}
                  value={profile.reasons}
                  onValueChange={(picked) => updateProfile({ reasons: picked })}
                />
                {profile.reasons.includes("other") && (
                  <Field>
                    <FieldLabel htmlFor="other-reason">What else?</FieldLabel>
                    <Input id="other-reason" aria-invalid={invalid("other-reason")} value={profile.otherReason} onChange={(e) => updateProfile({ otherReason: e.target.value })} />
                  </Field>
                )}
              </FieldGroup>
            )}
            {step === 2 && (
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="role">Your role</FieldLabel>
                  <NativeSelect id="role" aria-invalid={invalid("role")} value={profile.role} onChange={(e) => updateProfile({ role: e.target.value })}>
                    <NativeSelectOption value="" disabled>Choose one</NativeSelectOption>
                    {roles.map((r) => (
                      <NativeSelectOption key={r} value={r}>{r}</NativeSelectOption>
                    ))}
                  </NativeSelect>
                </Field>
                <Field>
                  <FieldLabel htmlFor="phone">Your phone number {optional}</FieldLabel>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <NativeSelect aria-label="Country code" className="w-full sm:w-52 sm:shrink-0" value={profile.phoneCode} onChange={(e) => updateProfile({ phoneCode: e.target.value })}>
                      {countries.map((c) => (
                        <NativeSelectOption key={c.code} value={c.code}>{c.label}</NativeSelectOption>
                      ))}
                    </NativeSelect>
                    <Input id="phone" aria-invalid={invalid("phone")} type="tel" inputMode="tel" autoComplete="tel-national" value={profile.phone} onChange={(e) => updateProfile({ phone: e.target.value })} />
                  </div>
                  {/* The error takes the note's place, so nothing moves. */}
                  {invalid("phone") ? (
                    <FieldError>{q.missing?.text}</FieldError>
                  ) : (
                    <FieldDescription className="flex items-center gap-1.5">
                      <LockIcon aria-hidden className="size-3.5 shrink-0" />
                      We will not share it with anyone.
                    </FieldDescription>
                  )}
                </Field>
                <Field>
                  <FieldLabel htmlFor="heard">How did you hear about us? {optional}</FieldLabel>
                  <NativeSelect id="heard" value={profile.heardFrom} onChange={(e) => updateProfile({ heardFrom: e.target.value })}>
                    <NativeSelectOption value="">Choose one</NativeSelectOption>
                    {sources.map((o) => (
                      <NativeSelectOption key={o} value={o}>{o}</NativeSelectOption>
                    ))}
                  </NativeSelect>
                </Field>
              </FieldGroup>
            )}
          </div>

          <div className="sticky bottom-0 bg-background py-3">
            <div className="flex items-center gap-2">
              {step > 0 && (
                <Button type="button" variant="ghost" size="lg" onClick={() => goToWelcomeStep(step - 1)}>
                  <ArrowLeftIcon data-icon="inline-start" />
                  Back
                </Button>
              )}
              <div className="ml-auto flex items-center gap-2">
                <Button
                  type="submit"
                  size="lg"
                  aria-disabled={Boolean(q.missing)}
                  aria-describedby="welcome-hint"
                  className="aria-disabled:bg-secondary aria-disabled:text-muted-foreground aria-disabled:shadow-none"
                >
                  {last ? "Go to Home" : "Continue"}
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </div>
            {/* For screen readers only: why the button is off. */}
            <p id="welcome-hint" className="sr-only">
              {q.missing?.text}
            </p>
          </div>
        </form>
      </main>
      <aside className="sticky top-3 m-3 hidden h-[calc(100svh-(--spacing(6)))] items-center justify-center overflow-hidden rounded-panel p-10 lg:flex">
        <Artwork tone="dawn" />
        <WorkspacePreview
          // Fills in when a step is finished, not on every click, so nothing flickers beside the form.
          company={step > 0 ? company : ""}
          questions={step > 1 ? starterQuestions(profile) : []}
          member={{ name: account.name, role: "Online" }}
          className="relative"
        />
      </aside>
    </div>
  )
}
