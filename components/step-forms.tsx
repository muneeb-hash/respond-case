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
const layout = "flex flex-1 flex-col gap-5 roomy:gap-7"
const actions = "mt-auto flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center"
/** Wide enough for its busy label, so the button does not change size either. */
const primary = "sm:min-w-36"

/** Help and errors share one reserved space under a field. */
function FieldNote({ error, className, children }: { error?: string | null; className?: string; children: ReactNode }) {
  return <div className={cn("min-h-10", className)}>{error ? <FieldError>{error}</FieldError> : <FieldDescription>{children}</FieldDescription>}</div>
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
      <ol className="flex flex-col gap-3 roomy:gap-4" aria-label={`What you will do in ${place}`}>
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

export interface BusinessDetails {
  company: string
  website: string
  /** The registered name, when it differs from the one customers know. */
  legalName: string
  officialAddress: string
}

export interface BusinessDetailsFormProps extends BusinessDetails {
  onSubmit: (values: BusinessDetails) => void
  onBack?: () => void
}

/**
 * Everything Meta asks about the business, in one place and before its window
 * opens. Sign-up's answers are already in.
 */
export function BusinessDetailsForm({ company, website, legalName, officialAddress, onSubmit, onBack }: BusinessDetailsFormProps) {
  const id = useId()
  const [v, setV] = useState<BusinessDetails>({ company, website, legalName, officialAddress })
  const [error, setError] = useState<string | null>(null)
  return (
    <form
      data-slot="business-details-form"
      className={layout}
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        if (!v.company.trim()) setError("Add your business name.")
        else onSubmit({ company: v.company.trim(), website: v.website.trim(), legalName: v.legalName.trim(), officialAddress: v.officialAddress.trim() })
      }}
    >
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2 roomy:gap-x-6 roomy:gap-y-7">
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
          <FieldNote error={error} className="min-h-5">Customers see it in WhatsApp.</FieldNote>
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
          <FieldDescription>It has to be online.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor={`${id}-l`}>Legal company name</FieldLabel>
          <Input
            id={`${id}-l`}
            placeholder="As on your registration papers"
            value={v.legalName}
            onChange={(e) => setV({ ...v, legalName: e.target.value })}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${id}-a`}>Official address</FieldLabel>
          <Input
            id={`${id}-a`}
            autoComplete="street-address"
            placeholder="Street, city, country"
            value={v.officialAddress}
            onChange={(e) => setV({ ...v, officialAddress: e.target.value })}
          />
        </Field>
      </div>
      <div className={actions}>
        <Button type="submit" size="lg" className={primary}>Save and continue</Button>
        {onBack && (
          <Button type="button" size="lg" variant="ghost" onClick={onBack}>
            Change number
          </Button>
        )}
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
}

/** The step that happens in Meta's own window. It says what is in there, and where someone left it. */
export function MetaConnectStep({ screens, stoppedAt = null, openLabel, onOpen, busy = false }: MetaConnectStepProps) {
  return (
    <div data-slot="meta-connect-step" className={layout}>
      <ol className="flex flex-col gap-3 roomy:gap-4" aria-label="What Meta asks for">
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
      <div className={actions}>
        <Button size="lg" className="sm:min-w-40" onClick={onOpen} disabled={busy}>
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
          <p className="max-w-sm rounded-xl rounded-bl-sm bg-chat-agent px-3 py-2 text-base">{preview.text}</p>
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
