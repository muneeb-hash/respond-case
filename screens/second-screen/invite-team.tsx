"use client"

import { useEffect, useId, useRef, useState, type FormEvent } from "react"

import { BackLink } from "@/components/back-link"
import { ChoiceGroup, type Choice } from "@/components/choice-group"
import { ErrorWithRetry } from "@/components/error-with-retry"
import { StatusBanner } from "@/components/status-banner"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

type Role = "reply" | "manage"

export interface InviteTeamScreenProps {
  /** Rejects when the invites could not be sent. */
  onSend: (invite: { emails: string[]; role: Role }) => Promise<void>
  /** Leaves for the Inbox, with or without an invite. */
  onDone: () => void
  /** The page this one was opened from. */
  back?: { href: string; label: string }
}

const labels = ["Email address", "Second email address (optional)", "Third email address (optional)"]

const roles: Choice<Role>[] = [
  { value: "reply", label: "Reply to customers", hint: "See and answer chats" },
  { value: "manage", label: "Manage the workspace", hint: "Also change channels and settings" },
]

const emailRe = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/

/** One message per field, or undefined when the field is fine. */
function checkEmails(emails: string[]): (string | undefined)[] {
  const clean = emails.map((email) => email.trim().toLowerCase())
  if (clean.every((email) => !email)) return ["Add at least one email address.", undefined, undefined]
  return clean.map((email, i) => {
    if (!email) return undefined
    if (/[\s,;]/.test(email)) return "Add one address here, without spaces or commas."
    if (!emailRe.test(email)) return "Add the full address, like name@company.com."
    if (clean.indexOf(email) < i) return "This address is already in the list."
    return undefined
  })
}

/** Asks the owner who else should answer customers, right after the first message came in. */
export function InviteTeamScreen({ onSend, onDone, back }: InviteTeamScreenProps) {
  const id = useId()
  const [emails, setEmails] = useState(["", "", ""])
  const [role, setRole] = useState<Role>()
  // Which questions were wrong at the last try. Changing an answer takes its mark away.
  const [flagged, setFlagged] = useState([false, false, false])
  const [roleFlagged, setRoleFlagged] = useState(false)
  const [status, setStatus] = useState<"editing" | "sending" | "failed" | "retrying" | "sent">("editing")

  const heading = useRef<HTMLHeadingElement>(null)
  const inputs = useRef<(HTMLInputElement | null)[]>([])
  const actions = useRef<HTMLDivElement>(null)

  const problems = checkEmails(emails)
  const invited = emails.map((email) => email.trim()).filter(Boolean)
  const busy = status === "sending" || status === "retrying"

  // The pressed button is gone or was switched off, so focus goes to what came in its place.
  useEffect(() => {
    if (status === "sent") heading.current?.focus()
    if (status === "failed") actions.current?.querySelector("button")?.focus()
  }, [status])

  async function send() {
    if (busy) return
    setFlagged(problems.map(Boolean))
    setRoleFlagged(!role)
    const firstProblem = problems.findIndex(Boolean)
    if (firstProblem !== -1) {
      inputs.current[firstProblem]?.focus()
      return
    }
    if (!role) {
      document.getElementById(`${id}-role`)?.querySelector("input")?.focus()
      return
    }
    setStatus(status === "failed" ? "retrying" : "sending")
    try {
      await onSend({ emails: invited, role })
      setStatus("sent")
    } catch {
      setStatus("failed")
    }
  }

  if (status === "sent") {
    const one = invited.length === 1
    return (
      <div className="mx-auto flex w-full max-w-content flex-col gap-8 p-page pb-24 md:p-page-md md:pb-24">
        <header className="flex flex-col gap-1">
          <h1 ref={heading} tabIndex={-1} className="text-xl font-semibold tracking-tight outline-none">
            {one ? "Your invite is on its way" : "Your invites are on their way"}
          </h1>
          <p className="text-muted-foreground">You can answer customers while your team joins.</p>
        </header>
        <StatusBanner variant="success" title={one ? "1 colleague invited" : `${invited.length} colleagues invited`}>
          <div className="flex flex-col gap-2">
            <ul className="flex flex-col gap-1">
              {invited.map((email) => (
                <li key={email} className="wrap-anywhere">
                  {email}
                </li>
              ))}
            </ul>
            <p>
              {one ? "They get an email with a link to join." : "Each of them gets an email with a link to join."}{" "}
              {role === "manage"
                ? "After that they can answer chats and change channels and settings."
                : "After that they can see and answer chats."}
            </p>
          </div>
        </StatusBanner>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button size="lg" onClick={onDone}>
            Go to Inbox
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-content flex-col gap-8 p-page pb-24 md:p-page-md md:pb-24">
      <header className="flex flex-col gap-1">
        {back && <BackLink {...back} />}
        <h1 className="text-xl font-semibold tracking-tight">Invite your team</h1>
        <p className="text-muted-foreground">Add up to three colleagues, so customers get an answer when you are busy.</p>
      </header>
      <form
        noValidate
        aria-busy={busy}
        className="flex flex-col gap-6"
        onSubmit={(e: FormEvent) => {
          e.preventDefault()
          void send()
        }}
      >
        <Card>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              {emails.map((email, i) => {
                const error = flagged[i] ? problems[i] : undefined
                return (
                  <Field key={labels[i]} data-invalid={Boolean(error) || undefined} className="gap-1.5">
                    <FieldLabel htmlFor={`${id}-email-${i}`}>{labels[i]}</FieldLabel>
                    <Input
                      ref={(node) => {
                        inputs.current[i] = node
                      }}
                      id={`${id}-email-${i}`}
                      type="email"
                      autoComplete="off"
                      value={email}
                      readOnly={busy}
                      aria-invalid={Boolean(error) || undefined}
                      aria-describedby={error ? `${id}-error-${i}` : undefined}
                      onChange={(e) => {
                        setEmails(emails.with(i, e.target.value))
                        setFlagged(flagged.with(i, false))
                      }}
                      onKeyDown={(e) => {
                        // ErrorWithRetry has no submit button, so Enter needs its own way to send.
                        if (e.key !== "Enter") return
                        e.preventDefault()
                        void send()
                      }}
                    />
                    <div className="min-h-5">{error && <FieldError id={`${id}-error-${i}`}>{error}</FieldError>}</div>
                  </Field>
                )
              })}
            </div>
            <ChoiceGroup
              id={`${id}-role`}
              legend="What will everyone you invite do?"
              options={roles}
              value={role ? [role] : []}
              error={roleFlagged ? "Choose what they will do." : ""}
              disabled={busy}
              onValueChange={([next]) => {
                setRole(next)
                setRoleFlagged(false)
              }}
            />
          </CardContent>
        </Card>
        <div ref={actions}>
          {status === "failed" || status === "retrying" ? (
            <ErrorWithRetry
              title={invited.length === 1 ? "Your invite was not sent" : "Your invites were not sent"}
              cause="The connection was lost while sending."
              nextStep="Everything you typed is still here. Check your internet connection, then try again."
              onRetry={send}
              retrying={status === "retrying"}
              secondaryLabel="Skip for now"
              onSecondary={onDone}
            />
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button type="submit" size="lg" disabled={busy}>
                {busy && <Spinner data-icon="inline-start" />}
                {busy ? "Sending invites" : "Send invites"}
              </Button>
              <Button type="button" size="lg" variant="ghost" disabled={busy} onClick={onDone}>
                Skip for now
              </Button>
            </div>
          )}
        </div>
      </form>
    </div>
  )
}
