import { CheckIcon, HourglassIcon } from "lucide-react"

import type { Step } from "@/components/step-list"
import { cn } from "@/lib/utils"

/**
 * The whole setup at a glance, always at the top of the screen. One segment per
 * step: green when done, blue while you are on it. It changes only when you move
 * to another step, never while you answer. This is the only place
 * that lists the steps: the work itself goes in a StepPanel below.
 */
export function StepOverview({ steps, label, className }: { steps: Step[]; label: string; className?: string }) {
  const currentIndex = steps.findIndex((s) => s.status === "in-progress" || s.status === "blocked")
  const finished = steps.every((s) => s.status === "done" || s.status === "skipped")
  return (
    <div data-slot="step-overview" className={cn("@container flex flex-col gap-2.5", className)}>
      <ol
        aria-label={label}
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
      >
        {steps.map((s, i) => (
          <li key={s.id} className="flex min-w-0 flex-col gap-2" aria-current={i === currentIndex ? "step" : undefined}>
            <span className="h-(--progress-height) overflow-hidden rounded-pill bg-progress-track">
              <span
                className={cn(
                  "block h-full origin-left rounded-pill transition-transform duration-700 ease-(--ease-out-expo)",
                  s.status === "done" && "bg-progress-fill-complete",
                  s.status === "in-progress" && "bg-progress-fill",
                  s.status === "blocked" && "bg-status-pending",
                  s.status === "skipped" && "bg-input"
                )}
                style={{
                  transform: `scaleX(${s.status === "not-started" ? 0 : 1})`,
                }}
              />
            </span>
            <span
              className={cn(
                "hidden items-start gap-1 text-xs leading-snug @2xl:flex",
                // Room for two lines from the start: a tick can wrap a label, and that must not push the page.
                steps.length > 3 && "min-h-[2lh]",
                i === currentIndex ? "font-semibold text-foreground" : "text-muted-foreground"
              )}
            >
              {s.status === "done" && <CheckIcon aria-hidden className="mt-px size-3.5 shrink-0 text-status-success" strokeWidth={3} />}
              {s.status === "blocked" && <HourglassIcon aria-hidden className="mt-px size-3.5 shrink-0 text-status-pending" />}
              <span className="line-clamp-2">{s.title}</span>
              <span className="sr-only">, {s.status.replace("-", " ")}</span>
            </span>
            <span className="sr-only @2xl:hidden">
              {s.title}, {s.status.replace("-", " ")}
            </span>
          </li>
        ))}
      </ol>
      <p aria-hidden className="text-sm font-medium text-muted-foreground @2xl:hidden">
        {finished ? "All steps done" : currentIndex >= 0 ? `Step ${currentIndex + 1} of ${steps.length}` : `${steps.length} steps`}
      </p>
    </div>
  )
}
