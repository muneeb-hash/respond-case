"use client"

import { ArrowRightIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Artwork } from "@/components/artwork"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface FirstRunPromptProps {
  title: string
  description: string
  primaryLabel: string
  onPrimary?: () => void
  secondaryLabel?: string
  onSecondary?: () => void
  /** A small picture of the result, e.g. ChatPeek. It sets no height of its own: keep it short. */
  children?: ReactNode
  className?: string
}

/** The one thing to do next, above the checklist. Replaces the welcome modal and trial banner that used to stack up. Kept short so the checklist under it stays in view. */
export function FirstRunPrompt({
  title,
  description,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  children,
  className,
}: FirstRunPromptProps) {
  return (
    <section
      data-slot="first-run-prompt"
      className={cn(
        "relative grid items-center gap-6 overflow-hidden rounded-panel p-5 text-chat-surface sm:px-8 sm:py-7",
        children && "lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-10",
        className
      )}
    >
      <Artwork tone="horizon" scrim="left" />
      <div className="relative flex flex-col gap-5">
        <div className="flex animate-rise flex-col gap-1.5">
          <h2 className="text-2xl leading-tight font-semibold tracking-tight text-balance">{title}</h2>
          <p className="max-w-[54ch] leading-relaxed">{description}</p>
        </div>
        <div className="flex animate-rise flex-col gap-2 sm:flex-row" style={{ animationDelay: "120ms" }}>
          <Button variant="inverse" className="min-h-(--target-min) sm:min-h-0" onClick={onPrimary}>
            {primaryLabel}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
          {secondaryLabel && (
            <Button variant="inverse-ghost" className="min-h-(--target-min) sm:min-h-0" onClick={onSecondary}>
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
      {children && <div className="relative hidden lg:block">{children}</div>}
    </section>
  )
}
