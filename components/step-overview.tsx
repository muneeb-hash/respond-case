import { HourglassIcon } from "lucide-react"

import type { Step, StepStatus } from "@/components/step-list"
import { cn } from "@/lib/utils"

/** How full a step's segment is, in percent. */
const filled: Record<StepStatus, number> = { "not-started": 0, "in-progress": 50, blocked: 50, done: 100, skipped: 100 }

/**
 * The whole setup at a glance, always at the top of the screen. One segment per
 * step, in one colour: half full while you are on it, full when it is done. It
 * changes only when you move to another step, never while you answer. This is the only place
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
                  "block h-full rounded-pill transition-transform duration-700 ease-(--ease-out-expo)",
                  s.status === "blocked" ? "bg-status-pending" : s.status === "skipped" ? "bg-input" : "bg-progress-fill"
                )}
                style={{ transform: `translateX(${filled[s.status] - 100}%)` }}
              />
            </span>
            <span
              className={cn(
                // One weight for every state, so a label never wraps differently as steps move on.
                "hidden items-start gap-1 text-sm leading-snug font-medium transition-colors @2xl:flex",
                i === currentIndex ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {s.status === "blocked" && <HourglassIcon aria-hidden className="mt-0.5 size-3.5 shrink-0 text-status-pending" />}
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
