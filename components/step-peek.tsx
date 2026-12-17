import type { ReactNode } from "react"

import { ChannelIcon, type Brand } from "@/components/brand-icons"
import { AgentAvatar, PersonAvatar } from "@/components/person-avatar"
import { cn } from "@/lib/utils"

export interface StepPeekProps {
  /** The moment this step leads to. */
  moment: "connect" | "first-message" | "agent" | "teammate"
  channel?: Brand
  className?: string
}

const customer = "Sofia Reyes"
const bubble = "rounded-xl px-3 py-1.5"

/** A small picture of what one step gives you. Decorative: the step says the same in words. */
export function StepPeek({ moment, channel = "whatsapp", className }: StepPeekProps) {
  const scenes: Record<StepPeekProps["moment"], ReactNode> = {
    connect: (
      <div className="flex items-end gap-2">
        <ChannelIcon brand={channel} size="md" className="animate-settle" />
        <p className={cn(bubble, "animate-rise rounded-bl-sm bg-card shadow-raised")}>Hi, are you open?</p>
      </div>
    ),
    "first-message": (
      <div className="flex w-full animate-rise items-center gap-2.5 rounded-control bg-card p-2.5 shadow-raised">
        <PersonAvatar name={customer} channel={channel} />
        <span className="flex min-w-0 flex-1 flex-col leading-snug">
          <span className="truncate font-semibold">{customer}</span>
          <span className="truncate text-muted-foreground">Hi, are you open?</span>
        </span>
        <span className="size-2 shrink-0 rounded-pill bg-primary" />
      </div>
    ),
    agent: (
      <div className="flex w-full flex-col gap-2">
        <p className={cn(bubble, "self-start rounded-bl-sm bg-card shadow-raised")}>Hi, are you open?</p>
        <div className="flex animate-rise items-end gap-2 self-end">
          <p className={cn(bubble, "rounded-br-sm bg-primary text-primary-foreground")}>Yes, until 18:00</p>
          <AgentAvatar size="sm" />
        </div>
      </div>
    ),
    teammate: (
      <div className="flex flex-col items-center gap-2.5">
        <div className="flex">
          <AgentAvatar size="lg" className="ring-3 ring-primary-subtle" />
          <PersonAvatar name="Dana Cole" size="lg" className="-ml-2 animate-rise rounded-pill ring-3 ring-primary-subtle" />
        </div>
        <p className="rounded-pill bg-card px-2.5 py-1 text-xs font-medium shadow-raised">Dana takes over</p>
      </div>
    ),
  }
  return (
    <div aria-hidden data-slot="step-peek" className={cn("flex h-34 w-60 shrink-0 items-center justify-center rounded-control bg-primary-subtle p-4 text-sm text-card-foreground", className)}>
      {scenes[moment]}
    </div>
  )
}
