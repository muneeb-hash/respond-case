"use client"

import { ExternalLinkIcon } from "lucide-react"
import { useEffect, useRef, type ReactNode } from "react"

import type { Step } from "@/components/step-list"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/**
 * The one step being worked on: what it is, why, and its form. Goes inside a
 * SetupPanel. StepOverview is the only place that lists and ticks the steps.
 */
export function StepPanel({ step, children, className }: { step: Step; children?: ReactNode; className?: string }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const shown = useRef(step.id)
  const waiting = step.status === "blocked"

  // Moving to the next step moves focus with it, so keyboard and screen reader users are not left behind.
  useEffect(() => {
    if (shown.current === step.id) return
    shown.current = step.id
    heading.current?.focus()
  }, [step.id])

  return (
    <section key={step.id} data-slot="step-panel" aria-labelledby={`step-${step.id}`} className={cn("flex flex-1 animate-settle flex-col gap-5 roomy:gap-7", className)}>
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h2 ref={heading} tabIndex={-1} id={`step-${step.id}`} className="text-lg font-semibold tracking-tight outline-none">
            {step.title}
          </h2>
          {step.external && !waiting && (
            <Badge variant="secondary">
              <ExternalLinkIcon data-icon="inline-start" />
              In {step.externalWith ?? "another app"}
            </Badge>
          )}
        </div>
        <p className="max-w-prose leading-relaxed text-pretty text-muted-foreground">{waiting ? step.blockedReason : step.description}</p>
      </div>
      {children && <div className="flex flex-1 flex-col">{children}</div>}
    </section>
  )
}
