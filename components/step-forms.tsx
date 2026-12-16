"use client"

import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, CopyIcon, LockIcon, SendIcon } from "lucide-react"
import { useId, useState, type ReactNode } from "react"

import { QrCode } from "@/components/qr-code"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

/** Every step fills its panel and keeps its buttons on the bottom edge, so they never move. */
const layout = "flex flex-1 flex-col gap-6"
const actions = "mt-auto flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center"
/** Wide enough for its busy label, so the button does not change size either. */
const primary = "sm:min-w-44"

/** Help and errors share one reserved space under a field. */
function FieldNote({ error, children }: { error?: string | null; children: ReactNode }) {
  return <div className="min-h-10">{error ? <FieldError>{error}</FieldError> : <FieldDescription>{children}</FieldDescription>}</div>
}

export interface OutsideStepProps {
  /** Where the work happens, e.g. "Meta". */
  place: string
  /** What the person will do there, in order. */
  tasks: string[]
  openLabel: string
  onOpen: () => void
  onDone: () => void
  /** True after the outside page was opened: the "done" button takes over as primary. */
  opened?: boolean
}

/** A step in someone else's product. It lists every screen ahead, then waits for you to come back. */
export function OutsideStep({ place, tasks, openLabel, onOpen, onDone, opened = false }: OutsideStepProps) {
  return (
    <div data-slot="outside-step" className={layout}>
      <ol className="flex flex-col gap-3" aria-label={`What you will do in ${place}`}>
        {tasks.map((t, i) => (
          <li key={t} className="flex items-center gap-3 text-sm">
            <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-pill bg-secondary text-xs font-semibold text-secondary-foreground tabular-nums">
              {i + 1}
            </span>
            {t}
          </li>
        ))}
      </ol>
      <div className={actions}>
        <Button size="lg" className={primary} variant={opened ? "outline" : "default"} onClick={onOpen}>
          {openLabel}
          <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
        <Button size="lg" variant={opened ? "default" : "outline"} onClick={onDone}>
          I finished this in {place}
        </Button>
      </div>
    </div>
  )
}

export interface BusinessDetailsFormProps {
  company: string
  website: string
  /** What to have at hand for the next step, in one sentence. */
  next: string
  onSubmit: (values: { company: string; website: string }) => void
}

/** Confirms what sign-up already asked, so Meta's window opens with it filled in. */
export function BusinessDetailsForm({ company, website, next, onSubmit }: BusinessDetailsFormProps) {
  const id = useId()
  const [v, setV] = useState({ company, website })
  const [error, setError] = useState<string | null>(null)
  return (
    <form
      data-slot="business-details-form"
      className={layout}
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        if (!v.company.trim()) setError("Add your business name.")
        else onSubmit({ company: v.company.trim(), website: v.website.trim() })
      }}
    >
      <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
        <Field data-invalid={error ? true : undefined}>
          <FieldLabel htmlFor={`${id}-c`}>Business name</FieldLabel>
          <Input
            id={`${id}-c`}
            autoComplete="organization"
            value={v.company}
            aria-invalid={error ? true : undefined}
            onChange={(e) => {
              setV({ ...v, company: e.target.value })
              setError(null)
            }}
          />
          <FieldNote error={error}>Customers see it in WhatsApp.</FieldNote>
        </Field>
        <Field>
          <FieldLabel htmlFor={`${id}-w`}>Website</FieldLabel>
          <Input
            id={`${id}-w`}
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="www.example.com"
            value={v.website}
            onChange={(e) => setV({ ...v, website: e.target.value })}
          />
          <FieldDescription>Meta asks for one that works.</FieldDescription>
        </Field>
      </div>
      <p className="text-sm text-pretty">{next}</p>
      <div className={actions}>
        <Button type="submit" size="lg" className={primary}>Save and continue</Button>
      </div>
    </form>
  )
}

export interface MetaConnectStepProps {
  /** The screens in Meta's window, in order. */
  screens: string[]
  /** Set when the window was closed early: the screen that was showing, counted from 0. */
  stoppedAt?: number | null
  openLabel: string
  onOpen: () => void
  /** Meta said yes and the channel is being linked. */
  busy?: boolean
  /** Something useful to do instead, shown when there is room. */
  children?: ReactNode
}

/** The step that happens in Meta's own window. It says what is in there, and where someone left it. */
export function MetaConnectStep({ screens, stoppedAt = null, openLabel, onOpen, busy = false, children }: MetaConnectStepProps) {
  return (
    <div data-slot="meta-connect-step" className={layout}>
      <ol className="flex flex-col gap-3" aria-label="What Meta asks for">
        {screens.map((t, i) => {
          const here = i === stoppedAt
          return (
            <li key={t} className="flex items-center gap-3 text-sm">
              <span
                aria-hidden
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-pill text-xs font-semibold tabular-nums",
                  here ? "bg-status-pending-subtle text-status-pending-foreground ring-1 ring-status-pending-border" : "bg-secondary text-secondary-foreground"
                )}
              >
                {i + 1}
              </span>
              <span className={cn(here && "font-semibold")}>{t}</span>
              {here && <span className="text-status-pending-foreground">You left here</span>}
            </li>
          )
        })}
      </ol>
      {children}
      <div className={actions}>
        <Button size="lg" className="sm:min-w-52" onClick={onOpen} disabled={busy}>
          {busy && <Spinner data-icon="inline-start" />}
          {busy ? "Connecting" : openLabel}
          {!busy && <ArrowUpRightIcon data-icon="inline-end" />}
        </Button>
      </div>
    </div>
  )
}

export interface FirstMessageStepProps {
  /** Opens a chat with the new channel, e.g. "wa.me/60123456789". */
  link: string
  /** What the code holds. Defaults to the link. */
  qrValue?: string
  hint?: string
  onOpenInbox: () => void
  /** Extra button beside the main one. */
  children?: ReactNode
}

/** The channel is live: scan, write, and watch it arrive. */
export function FirstMessageStep({ link, qrValue, hint, onOpenInbox, children }: FirstMessageStepProps) {
  const [copied, setCopied] = useState(false)
  return (
    <div data-slot="first-message-step" className={layout}>
      <div className="flex items-center gap-6">
        {/* A phone cannot scan its own screen, so small screens get the link only. */}
        <QrCode value={qrValue ?? `https://${link}`} label="Code that opens the chat" className="hidden w-36 shrink-0 sm:block" />
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <p className="text-sm">
            <span className="hidden sm:inline">Scan with your phone, or open this link on it.</span>
            <span className="sm:hidden">Open this link on another phone.</span>
          </p>
          <InputGroup>
            <InputGroupInput aria-label="Chat link" readOnly value={link} />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                aria-label={copied ? "Copied" : "Copy link"}
                onClick={() => {
                  void navigator.clipboard?.writeText(`https://${link}`)
                  setCopied(true)
                }}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
        </div>
      </div>
      <div className={actions}>
        <Button size="lg" className={primary} onClick={onOpenInbox}>
          Open Inbox
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        {children}
      </div>
    </div>
  )
}

const tokenRe = /^\d{6,}:[\w-]{10,}$/
const sampleToken = "7203345187:SAMPLE-not-a-real-token"

export interface BotTokenFormProps {
  onSubmit: (token: string) => void
  busy?: boolean
}

export function BotTokenForm({ onSubmit, busy = false }: BotTokenFormProps) {
  const id = useId()
  const [token, setToken] = useState("")
  const [error, setError] = useState<string | null>(null)
  return (
    <form
      data-slot="bot-token-form"
      className={layout}
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const t = token.trim()
        if (!tokenRe.test(t)) {
          setError(
            !t
              ? "Paste the token BotFather sent you."
              : !t.includes(":")
                ? "That looks like only part of the token. Copy the whole line, including the colon."
                : "Some characters are missing. Copy the token again from BotFather."
          )
          return
        }
        onSubmit(t)
      }}
    >
        <Field data-invalid={error ? true : undefined}>
          <FieldLabel htmlFor={id}>Bot token</FieldLabel>
          <InputGroup>
            <InputGroupInput
              id={id}
              autoComplete="off"
              spellCheck={false}
              placeholder="123456789:AAExampleToken"
              value={token}
              aria-invalid={error ? true : undefined}
              onChange={(e) => {
                setToken(e.target.value)
                setError(null)
              }}
            />
            <InputGroupAddon>
              <LockIcon />
            </InputGroupAddon>
          </InputGroup>
          <FieldNote error={error}>Treat it like a password. Anyone with it can write as your bot.</FieldNote>
        </Field>
        <div className={actions}>
          <Button type="submit" size="lg" className={primary} disabled={busy}>
            {busy && <Spinner data-icon="inline-start" />}
            {busy ? "Connecting bot" : "Connect bot"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="lg"
            disabled={busy}
            onClick={() => {
              setToken(sampleToken)
              setError(null)
            }}
          >
            Use a sample token
          </Button>
        </div>
    </form>
  )
}

export interface SendTestStepProps {
  onSend: () => void
  onSkip?: () => void
  busy?: boolean
  /** The message that will be sent, and where to. */
  preview?: { to?: string; text: string }
}

export function SendTestStep({ onSend, onSkip, busy = false, preview }: SendTestStepProps) {
  return (
    <div data-slot="send-test-step" className={layout}>
      {preview && (
        <figure className="flex flex-col items-start gap-2">
          <figcaption className="text-sm font-medium">{preview.to ? `From ${preview.to}` : "We will send"}</figcaption>
          <p className="max-w-sm rounded-2xl rounded-bl-md bg-chat-agent px-4 py-2.5 text-sm leading-relaxed">{preview.text}</p>
        </figure>
      )}
      <div className={actions}>
        <Button size="lg" className={primary} onClick={onSend} disabled={busy}>
          {busy ? <Spinner data-icon="inline-start" /> : <SendIcon data-icon="inline-start" />}
          {busy ? "Sending" : "Send test message"}
        </Button>
        {onSkip && (
          <Button variant="ghost" size="lg" onClick={onSkip} disabled={busy}>
            Skip, I will test it myself
          </Button>
        )}
      </div>
    </div>
  )
}
