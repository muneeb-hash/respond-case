"use client"

import { CircleDashedIcon, CircleMinusIcon, ExternalLinkIcon, HourglassIcon, type LucideIcon } from "lucide-react"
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
  /** A small picture of what the step is about, e.g. channel logos. Sits before the button. */
  visual?: ReactNode
  /** The step happens outside this product, so it cannot be detected automatically. */
  external?: boolean
  /** Name of the outside place, e.g. "Meta" or "Telegram". */
  externalWith?: string
  /** Shown when status is "blocked": the cause, in plain words. */
  blockedReason?: string
  /** Primary action on the active step. */
  actionLabel?: string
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
  title?: string
  /** One line under the title: what these steps are for. */
  description?: string
  icon?: LucideIcon
  /** Replaces the default "n of m done". */
  summary?: string
  /**
   * The step with the filled button. Defaults to the first open one.
   * Pass null when something else on the page already holds the main action.
   */
  primaryId?: string | null
  onAction?: (stepId: string) => void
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
function StatusMarker({ step }: { step: Step }) {
  if (step.status === "done") return <ProgressRing value={100} className="size-6" />
  if (step.status === "in-progress" && step.progress) return <ProgressRing value={step.progress * 100} className="size-6" />
  const Icon = { blocked: HourglassIcon, skipped: CircleMinusIcon, "in-progress": CircleDashedIcon, "not-started": CircleDashedIcon }[step.status]
  return (
    <Icon
      aria-hidden
      className={cn(
        "size-6 shrink-0",
        step.status === "blocked" ? "p-0.5 text-status-pending" : step.status === "in-progress" ? "text-foreground" : "text-muted-foreground/70"
      )}
    />
  )
}

/** A group of steps: what they are for on the left, one row per step on the right. */
export function StepList({
  steps,
  title,
  description,
  icon: Icon,
  summary,
  primaryId,
  onAction,
  onMarkComplete,
  onSkip,
  className,
}: StepListProps) {
  const progress = getStepProgress(steps)
  const complete = progress.total > 0 && progress.done === progress.total
  // Under a list title steps are h3. Without one they follow the page title directly.
  const StepHeading = title ? "h3" : "h2"
  const filled = primaryId === undefined ? steps.find((s) => s.status === "in-progress")?.id : primaryId
  const touch = "min-h-(--target-min) sm:min-h-0"
  return (
    <section
      data-slot="step-list"
      className={cn("@container rounded-panel border bg-card p-5 text-card-foreground shadow-raised sm:p-6", className)}
    >
      <div className={cn("grid gap-5", title && "@3xl:grid-cols-[minmax(0,2fr)_minmax(0,3.4fr)] @3xl:gap-8")}>
        {title && (
          <header className="flex flex-col items-start gap-2.5">
            <h2 className="flex items-center gap-2.5 font-semibold">
              {Icon && <Icon aria-hidden className="size-5 text-muted-foreground" />}
              {title}
            </h2>
            {description && <p className="max-w-[44ch] text-sm leading-relaxed text-muted-foreground">{description}</p>}
            <Badge variant="secondary" className={cn("h-6 px-2.5 tabular-nums", complete && "bg-status-success-subtle text-status-success-foreground")}>
              {summary ?? `${progress.done} of ${progress.total} done`}
            </Badge>
          </header>
        )}

        <ol className="flex flex-col gap-3">
          {steps.map((step) => {
            const active = step.status === "in-progress"
            const quiet = step.status === "skipped" || step.status === "not-started"
            const note = step.status === "done" ? step.result : step.status === "blocked" ? step.blockedReason : step.status === "skipped" ? undefined : step.description
            const manual = active && step.external && onMarkComplete
            const buttons = (active && (step.actionLabel || onSkip)) || (step.status === "done" && step.doneActionLabel)
            return (
              <li
                key={step.id}
                data-status={step.status}
                aria-current={step.id === filled ? "step" : undefined}
                className="flex min-h-17 flex-wrap items-center gap-x-4 gap-y-3 rounded-surface border px-4 py-3 transition-colors duration-300"
              >
                <StatusMarker step={step} />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <StepHeading className={cn("text-sm leading-6 font-semibold", quiet && "text-muted-foreground")}>{step.title}</StepHeading>
                    <span className="sr-only">{statusLabel[step.status]}</span>
                    {step.status === "skipped" && <Badge variant="secondary">Skipped</Badge>}
                    {step.external && active && (
                      <Badge variant="secondary">
                        <ExternalLinkIcon data-icon="inline-start" />
                        In {step.externalWith ?? "another app"}
                      </Badge>
                    )}
                    {step.estimate && (active || step.status === "not-started") && (
                      <span className="text-sm text-muted-foreground">{step.estimate}</span>
                    )}
                  </div>
                  {note && (
                    <p className={cn("text-sm leading-snug", step.status === "blocked" ? "text-status-pending-foreground" : "text-muted-foreground")}>{note}</p>
                  )}
                </div>
                {step.visual && (
                  <div aria-hidden className="hidden shrink-0 items-center @md:flex">
                    {step.visual}
                  </div>
                )}
                {buttons && (
                  <div className={cn("flex flex-col gap-2 pl-10 @md:flex-row @md:items-center @md:pl-0", manual || onSkip ? "w-full @md:pl-10" : "w-full @md:w-auto")}>
                    {active && step.actionLabel && (
                      <Button size="sm" variant={step.id === filled ? "default" : "outline"} className={touch} onClick={() => onAction?.(step.id)}>
                        {step.actionLabel}
                      </Button>
                    )}
                    {manual && (
                      <Button size="sm" variant="outline" className={touch} onClick={() => onMarkComplete(step.id)}>
                        I finished this in {step.externalWith ?? "the other app"}
                      </Button>
                    )}
                    {active && onSkip && (
                      <Button size="sm" variant="ghost" className={touch} onClick={() => onSkip(step.id)}>
                        Skip for now
                      </Button>
                    )}
                    {step.status === "done" && step.doneActionLabel && (
                      <Button size="sm" variant="ghost" className={touch} onClick={() => onAction?.(step.id)}>
                        {step.doneActionLabel}
                      </Button>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
