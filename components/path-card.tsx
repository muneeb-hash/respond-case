"use client"

import { useEffect, useId, useRef, useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export interface PathCardProps {
  /** Changes with the question, so focus and motion follow it. */
  id: string
  title: string
  description: string
  /** One or two buttons, or a short form. */
  children?: ReactNode
  className?: string
}

/**
 * The next decision, asked inside the conversation it is about. Answering it
 * changes the chat above and brings up the next one in the same place and at
 * the same size, so nobody has to go back to a checklist.
 */
export function PathCard({ id, title, description, children, className }: PathCardProps) {
  const heading = useRef<HTMLHeadingElement>(null)
  const shown = useRef(id)
  useEffect(() => {
    if (shown.current === id) return
    shown.current = id
    heading.current?.focus()
  }, [id])
  return (
    <section data-slot="path-card" aria-labelledby={`path-${id}`} className={cn("rounded-surface bg-card p-4 ring-1 ring-border", className)}>
      <div key={id} className="flex min-h-40 animate-settle flex-col gap-3 sm:min-h-30">
        <div className="flex flex-col gap-0.5">
          <h3 ref={heading} tabIndex={-1} id={`path-${id}`} className="font-semibold outline-none">{title}</h3>
          <p className="text-sm text-pretty text-muted-foreground">{description}</p>
        </div>
        {children && <div className="mt-auto flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-start">{children}</div>}
      </div>
    </section>
  )
}

const emailRe = /^\S+@\S+\.\S+$/

export interface InviteFormProps {
  onInvite: (email: string) => void
  /** The way on for someone who works alone. */
  onSkip?: () => void
}

/** One email, one button. Roles and access can wait until the person has joined. */
export function InviteForm({ onInvite, onSkip }: InviteFormProps) {
  const id = useId()
  const [email, setEmail] = useState("")
  const [error, setError] = useState(false)
  return (
    <form
      data-slot="invite-form"
      noValidate
      className="flex w-full flex-col gap-2 sm:flex-row sm:items-start"
      onSubmit={(e) => {
        e.preventDefault()
        const value = email.trim()
        if (emailRe.test(value)) onInvite(value)
        else setError(true)
      }}
    >
      <Field data-invalid={error || undefined} className="min-w-0 flex-1 gap-1">
        <FieldLabel htmlFor={id} className="sr-only">Work email</FieldLabel>
        <Input
          id={id}
          type="email"
          autoComplete="off"
          placeholder="name@company.com"
          value={email}
          aria-invalid={error || undefined}
          onChange={(e) => {
            setEmail(e.target.value)
            setError(false)
          }}
        />
        <div className="min-h-5">{error && <FieldError>Add a full email address.</FieldError>}</div>
      </Field>
      <Button type="submit" size="lg">Send invite</Button>
      {onSkip && <Button type="button" size="lg" variant="ghost" onClick={onSkip}>Just me for now</Button>}
    </form>
  )
}
