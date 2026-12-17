import { cn } from "@/lib/utils"

export interface ProgressBarProps {
  /** 0 to 100 */
  value: number
  /** Accessible name, e.g. "Channel setup progress" */
  label: string
  size?: "md" | "lg"
  className?: string
}

/** Token-driven progress bar. Fill animates so each sub-step visibly advances. */
export function ProgressBar({
  value,
  label,
  size = "md",
  className,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      data-slot="progress-bar"
      className={cn(
        "w-full overflow-hidden rounded-pill bg-progress-track",
        size === "lg" ? "h-(--progress-height-lg)" : "h-(--progress-height)",
        className
      )}
    >
      <div
        className="h-full rounded-pill bg-progress-fill transition-transform duration-700 ease-(--ease-out-expo)"
        style={{ transform: `translateX(${clamped - 100}%)` }}
      />
    </div>
  )
}
