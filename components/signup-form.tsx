"use client"

import { useId, useState } from "react"

import { GoogleMark } from "@/components/brand-icons"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export interface SignupValues {
  name: string
  email: string
  password: string
}

export interface SignupFormProps {
  onSubmit: (values: SignupValues) => void
  /** Shows "Continue with Google" when set. */
  onGoogle?: () => void
  /** Pre-filled values, useful for stories. */
  defaultValues?: Partial<SignupValues>
  /** Force an error on the email field, e.g. "That email already has an account." */
  emailError?: string
  className?: string
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The first field that still needs something, and why. */
function firstMissing(v: SignupValues): { field: keyof SignupValues; text: string } | null {
  if (!v.name.trim()) return { field: "name", text: "Add your name" }
  if (!emailRe.test(v.email)) return { field: "email", text: "Add a work email" }
  if (v.password.length < 8) return { field: "password", text: "Choose a password of 8 or more characters" }
  return null
}

/**
 * Three fields. Pressing the button too early goes to the first field that
 * still needs something and outlines it.
 */
export function SignupForm({ onSubmit, onGoogle, defaultValues, emailError, className }: SignupFormProps) {
  const id = useId()
  const [v, setV] = useState<SignupValues>({
    name: "",
    email: "",
    password: "",
    ...defaultValues,
  })
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [pressedOn, setPressedOn] = useState<string | null>(null)
  const missing = firstMissing(v)
  const skipped = (k: keyof SignupValues) => pressedOn === k && missing?.field === k
  const set = (k: keyof SignupValues) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setV((p) => ({ ...p, [k]: e.target.value }))
  const blur = (k: string) => () => setTouched((t) => ({ ...t, [k]: true }))
  const emailInvalid = Boolean(emailError) || (touched.email && v.email.length > 0 && !emailRe.test(v.email))
  const passwordInvalid = touched.password && v.password.length > 0 && v.password.length < 8

  return (
    <form
      data-slot="signup-form"
      className={cn("flex flex-col gap-6", className)}
      onSubmit={(e) => {
        e.preventDefault()
        if (!missing) return onSubmit(v)
        setPressedOn(missing.field)
        document.getElementById(`${id}-${missing.field}`)?.focus()
      }}
      noValidate
    >
      <FieldGroup className="gap-5">
        {onGoogle && (
          <>
            <Button type="button" variant="outline" size="lg" onClick={onGoogle}>
              <GoogleMark data-icon="inline-start" />
              Continue with Google
            </Button>
            <FieldSeparator>or use your email</FieldSeparator>
          </>
        )}
        <Field>
          <FieldLabel htmlFor={`${id}-name`}>Your name</FieldLabel>
          <Input id={`${id}-name`} autoComplete="name" value={v.name} onChange={set("name")} onBlur={blur("name")} aria-invalid={skipped("name") || undefined} />
        </Field>
        <Field data-invalid={emailInvalid || undefined}>
          <FieldLabel htmlFor={`${id}-email`}>Work email</FieldLabel>
          <Input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            inputMode="email"
            value={v.email}
            onChange={set("email")}
            onBlur={blur("email")}
            aria-invalid={emailInvalid || skipped("email") || undefined}
          />
          {emailInvalid && (
            <FieldError>{emailError ?? "Enter an email like name@company.com"}</FieldError>
          )}
        </Field>
        <Field data-invalid={passwordInvalid || undefined}>
          <FieldLabel htmlFor={`${id}-password`}>Password</FieldLabel>
          <Input
            id={`${id}-password`}
            type="password"
            autoComplete="new-password"
            value={v.password}
            onChange={set("password")}
            onBlur={blur("password")}
            aria-invalid={passwordInvalid || skipped("password") || undefined}
          />
          <FieldDescription>At least 8 characters.</FieldDescription>
        </Field>
      </FieldGroup>

      <div className="flex flex-col gap-2">
        <Button
          type="submit"
          size="lg"
          aria-disabled={Boolean(missing)}
          aria-describedby={`${id}-missing`}
          className="aria-disabled:bg-secondary aria-disabled:text-muted-foreground aria-disabled:shadow-none"
        >
          Create account
        </Button>
        {/* For screen readers only: why the button is off. */}
        <p id={`${id}-missing`} className="sr-only">
          {missing?.text}
        </p>
        <p className="text-center text-sm text-muted-foreground">14-day free trial. No card needed.</p>
      </div>
    </form>
  )
}
