"use client"

import { CircleAlertIcon, RotateCcwIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

export interface ErrorWithRetryProps {
  /** What went wrong, in one plain sentence. */
  title: string
  /** The cause. Never leave this out: people cannot fix what they cannot name. */
  cause: ReactNode
  /** What to do next, if retrying alone will not help. */
  nextStep?: ReactNode
  onRetry: () => void
  retrying?: boolean
  retryLabel?: string
  secondaryLabel?: string
  onSecondary?: () => void
  className?: string
}

export function ErrorWithRetry({
  title,
  cause,
  nextStep,
  onRetry,
  retrying = false,
  retryLabel = "Try again",
  secondaryLabel,
  onSecondary,
  className,
}: ErrorWithRetryProps) {
  return (
    <div
      data-slot="error-with-retry"
      role="alert"
      className={cn(
        "flex flex-col gap-4 rounded-surface border border-status-blocker-border bg-status-blocker-subtle p-card text-status-blocker-foreground",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <CircleAlertIcon className="mt-0.5 size-5 shrink-0" aria-hidden />
        <div className="flex flex-col gap-1">
          <p className="text-base font-semibold">{title}</p>
          <p className="max-w-prose text-sm leading-relaxed">
            <span className="font-medium">Why: </span>
            {cause}
          </p>
          {nextStep && <p className="text-sm">{nextStep}</p>}
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button
          onClick={onRetry}
          disabled={retrying}
          className="min-h-(--target-min) sm:min-h-0"
        >
          {retrying ? (
            <Spinner data-icon="inline-start" />
          ) : (
            <RotateCcwIcon data-icon="inline-start" />
          )}
          {retrying ? "Retrying" : retryLabel}
        </Button>
        {secondaryLabel && (
          <Button
            variant="outline"
            disabled={retrying}
            onClick={onSecondary}
            className="min-h-(--target-min) text-foreground sm:min-h-0"
          >
            {secondaryLabel}
          </Button>
        )}
      </div>
    </div>
  )
}
