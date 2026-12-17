"use client"

import { ArrowRightIcon, ExternalLinkIcon, HourglassIcon, MinusIcon } from "lucide-react"
import type { ReactNode } from "react"

import { ProgressRing } from "@/components/progress-ring"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type StepStatus = "not-started" | "in-progress" | "done" | "blocked" | "skipped"

export interface Step {
  id: string
  title: string
  description?: ReactNode
  status: StepStatus
  /** The step happens outside this product, so it cannot be detected automatically. */
  external?: boolean
  /** Name of the outside place, e.g. "Meta" or "Telegram". */
  externalWith?: string
  /** Shown when status is "blocked": the cause, in plain words. */
  blockedReason?: string
  /** Primary action on the active step. */
  actionLabel?: string
  /** A small picture of what the step gives you, shown while it is open. Hidden on phones. */
  visual?: ReactNode
  /** Does the step right here, e.g. a short form. Takes the place of the buttons. */
  content?: ReactNode
  /** A second way to do the same step. Always quieter than the action. */
  alternative?: ReactNode
  /** Quiet action once the step is done, e.g. "Manage". */
  doneActionLabel?: string
  /** Rough time, e.g. "2 min". */
  estimate?: string
  /** What the step produced, shown once done, e.g. the connected number. */
  result?: string
  /** 0 to 1. Lets a step that is itself a multi-step task count partially. Only used while in progress. */
  progress?: number
}

export interface StepListProps {
  steps: Step[]
  onAction?: (stepId: string) => void
  /** The quiet choice beside the main button, e.g. "Use another channel". */
  onAlternative?: (stepId: string) => void
  /** Manual fallback for steps the product cannot detect. Rendered for external steps that are in progress. */
  onMarkComplete?: (stepId: string) => void
  onSkip?: (stepId: string) => void
  className?: string
}

/**
 * Progress follows real actions: done counts 1. An in-progress step counts
 * only the fraction it reports (`progress`), never by default. Skipped steps
 * are left out of the total.
 */
export function getStepProgress(steps: Step[]) {
  const counted = steps.filter((s) => s.status !== "skipped")
  const done = counted.filter((s) => s.status === "done").length
  const partial = counted
    .filter((s) => s.status === "in-progress")
    .reduce((sum, s) => sum + Math.max(0, Math.min(1, s.progress ?? 0)), 0)
  const percent = counted.length ? Math.round(((done + partial) / counted.length) * 100) : 0
  return { done, total: counted.length, percent }
}

const statusLabel: Record<StepStatus, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  done: "Done",
  blocked: "Waiting",
  skipped: "Skipped",
}

/** Every state has its own shape, so none relies on colour alone. */
function StatusMarker({ step, number, current }: { step: Step; number: number; current: boolean }) {
  if (step.status === "done") return <ProgressRing value={100} className="size-7" />
  if (step.status === "in-progress" && step.progress) return <ProgressRing value={step.progress * 100} className="size-7" />
  const Icon = step.status === "blocked" ? HourglassIcon : step.status === "skipped" ? MinusIcon : undefined
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-7 shrink-0 place-items-center rounded-pill border text-sm font-semibold tabular-nums",
        current ? "border-primary bg-primary text-primary-foreground" : step.status === "blocked" ? "border-status-pending-border text-status-pending-foreground" : "border-input text-muted-foreground"
      )}
    >
      {Icon ? <Icon className="size-3.5" /> : number}
    </span>
  )
}

/**
 * Steps as one path from top to bottom. Only the current step is open: it holds
 * its explanation, a small picture and the one filled button, or the form
 * itself. The others are a single line, so the page never asks for two things
 * at once.
 */
export function StepList({ steps, onAction, onAlternative, onMarkComplete, onSkip, className }: StepListProps) {
  const currentId = steps.find((s) => s.status === "in-progress")?.id
  const touch = "max-sm:min-h-(--target-min)"
  return (
    <ol data-slot="step-list" className={cn("flex flex-col divide-y rounded-surface border bg-card", className)}>
      {steps.map((step, i) => {
        const current = step.id === currentId
        const note = current ? step.description : step.status === "done" ? step.result : step.status === "blocked" ? step.blockedReason : undefined
        // Finished, skipped and half-open steps stay reachable, quietly.
        const quiet = step.status === "done" ? step.doneActionLabel : step.status === "skipped" || (step.status === "in-progress" && !current) ? step.actionLabel : undefined
        return (
          <li key={step.id} data-status={step.status} aria-current={current ? "step" : undefined} className={cn("flex gap-4 px-4 sm:px-6", current ? "py-6" : "items-center py-4")}>
            <StatusMarker step={step} number={i + 1} current={current} />
            <div className="flex min-w-0 flex-1 items-center gap-2 md:gap-8">
              <div className="flex min-w-0 flex-1 flex-col">
                <div className={cn("flex min-h-7 flex-wrap items-center gap-x-2.5", !current && "sm:min-h-0")}>
                  <h2 className={cn(current ? "text-lg font-semibold tracking-tight" : "text-base font-medium", !current && step.status !== "done" && "text-muted-foreground")}>{step.title}</h2>
                  <span className="sr-only">{statusLabel[step.status]}</span>
                  {step.status === "skipped" && <Badge variant="secondary">Skipped</Badge>}
                  {step.external && current && (
                    <Badge variant="secondary">
                      <ExternalLinkIcon data-icon="inline-start" />
                      In {step.externalWith ?? "another app"}
                    </Badge>
                  )}
                  {step.estimate && step.status !== "done" && step.status !== "skipped" && <span className="text-sm text-muted-foreground">{step.estimate}</span>}
                </div>
                {note && (
                  <p className={cn("text-pretty", current ? "mt-1 max-w-line text-base leading-relaxed" : "text-sm", step.status === "blocked" ? "text-status-pending-foreground" : "text-muted-foreground")}>{note}</p>
                )}
                {current && (
                  <div className="mt-5 flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                    {step.content}
                    {!step.content && step.actionLabel && (
                      <Button size="lg" className={touch} onClick={() => onAction?.(step.id)}>
                        {step.actionLabel}
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>
                    )}
                    {step.external && onMarkComplete && (
                      <Button variant="outline" size="lg" className={touch} onClick={() => onMarkComplete(step.id)}>
                        I finished this in {step.externalWith ?? "the other app"}
                      </Button>
                    )}
                    {step.alternative && onAlternative && (
                      <Button variant="ghost" size="lg" className={touch} onClick={() => onAlternative(step.id)}>
                        {step.alternative}
                      </Button>
                    )}
                    {onSkip && (
                      <Button variant="ghost" size="lg" className={touch} onClick={() => onSkip(step.id)}>
                        Skip for now
                      </Button>
                    )}
                  </div>
                )}
              </div>
              {current && step.visual && <div className="max-md:hidden">{step.visual}</div>}
              {quiet && (
                <Button variant="ghost" className={cn("-my-1 shrink-0 text-muted-foreground", touch)} onClick={() => onAction?.(step.id)}>
                  {quiet}
                </Button>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
