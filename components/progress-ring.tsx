import { cn } from "@/lib/utils"

export interface ProgressRingProps {
  /** 0 to 100 */
  value: number
  /** Accessible name. Leave it out when the words beside the ring already say the progress. */
  label?: string
  className?: string
}

const radius = 8
const length = 2 * Math.PI * radius

/** Progress in the space of an icon. It fills clockwise and turns into a tick at 100. */
export function ProgressRing({ value, label, className }: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)))
  const complete = clamped === 100
  const a11y = label
    ? { role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": clamped }
    : { "aria-hidden": true }
  return (
    <svg viewBox="0 0 20 20" data-slot="progress-ring" fill="none" className={cn("size-5 shrink-0", className)} {...a11y}>
      <circle cx="10" cy="10" r={radius} strokeWidth="2.5" className="stroke-muted-foreground/30" />
      <circle
        cx="10"
        cy="10"
        r={radius}
        strokeWidth="2.5"
        strokeLinecap={clamped > 0 ? "round" : "butt"}
        strokeDasharray={length}
        strokeDashoffset={length * (1 - clamped / 100)}
        transform="rotate(-90 10 10)"
        className={cn(
          "transition-[stroke-dashoffset,stroke] duration-700 ease-(--ease-out-expo)",
          complete ? "stroke-progress-fill-complete" : "stroke-progress-fill"
        )}
      />
      {complete && (
        <g>
          <circle cx="10" cy="10" r="9.25" className="fill-progress-fill-complete" />
          <path d="m6.4 10.3 2.4 2.4 4.8-5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stroke-background" />
        </g>
      )}
    </svg>
  )
}
