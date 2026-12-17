import { BookmarkCheckIcon, CircleAlertIcon, CircleCheckIcon, HourglassIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

export type StatusTone = "neutral" | "pending" | "success" | "error"

export interface StatusLineProps {
  tone?: StatusTone
  /** One short sentence. It replaces the last one in the same place. */
  message: string
  actionLabel?: string
  onAction?: () => void
  /** The action is running. */
  busy?: boolean
  className?: string
}

const tones: Record<StatusTone, { surface: string; icon: typeof CircleCheckIcon }> = {
  neutral: { surface: "bg-muted/60 text-muted-foreground", icon: BookmarkCheckIcon },
  pending: { surface: "bg-status-pending-subtle text-status-pending-foreground", icon: HourglassIcon },
  success: { surface: "bg-status-success-subtle text-status-success-foreground", icon: CircleCheckIcon },
  error: { surface: "bg-status-blocker-subtle text-status-blocker-foreground", icon: CircleAlertIcon },
}

/**
 * The one place a panel talks about its state. It is always there and always
 * the same height, so news changes its words and colour but never moves the page.
 */
export function StatusLine({ tone = "neutral", message, actionLabel, onAction, busy = false, className }: StatusLineProps) {
  const { surface, icon: Icon } = tones[tone]
  return (
    <div
      data-slot="status-line"
      data-tone={tone}
      className={cn("flex h-18 shrink-0 items-center gap-3 border-t px-5 transition-colors duration-500 sm:h-14 xl:px-8 roomy:px-10", surface, className)}
    >
      <p role="status" className="min-w-0 flex-1 text-sm leading-snug font-medium">
        <span key={message} className="flex animate-settle items-center gap-2.5">
          {busy ? <Spinner role="presentation" aria-label={undefined} aria-hidden className="size-4.5 shrink-0" /> : <Icon aria-hidden className="size-4.5 shrink-0" />}
          <span className="line-clamp-2">{message}</span>
        </span>
      </p>
      {actionLabel && (
        <Button variant="outline" className="shrink-0 text-foreground" onClick={onAction} disabled={busy}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
