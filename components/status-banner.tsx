"use client"

import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  XIcon,
} from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

export type StatusBannerVariant = "info" | "pending" | "success" | "error"

export interface StatusBannerProps {
  variant: StatusBannerVariant
  title: string
  children?: ReactNode
  /** Primary action, e.g. "Check status". */
  actionLabel?: string
  onAction?: () => void
  onDismiss?: () => void
  className?: string
}

const styles: Record<StatusBannerVariant, string> = {
  info: "border-status-info-border bg-status-info-subtle text-status-info-foreground",
  pending: "border-status-pending-border bg-status-pending-subtle text-status-pending-foreground",
  success: "border-status-success-border bg-status-success-subtle text-status-success-foreground",
  error: "border-status-blocker-border bg-status-blocker-subtle text-status-blocker-foreground",
}

function Icon({ variant }: { variant: StatusBannerVariant }) {
  switch (variant) {
    case "pending":
      return <Spinner className="size-5" />
    case "success":
      return <CircleCheckIcon className="size-5" />
    case "error":
      return <CircleAlertIcon className="size-5" />
    default:
      return <InfoIcon className="size-5" />
  }
}

/** Each variant has its own icon, so success and error are never the same glyph. */
export function StatusBanner({
  variant,
  title,
  children,
  actionLabel,
  onAction,
  onDismiss,
  className,
}: StatusBannerProps) {
  return (
    <div
      data-slot="status-banner"
      data-variant={variant}
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-surface border px-5 py-4",
        styles[variant],
        className
      )}
    >
      <span className="mt-0.5 shrink-0" aria-hidden>
        <Icon variant={variant} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-sm font-semibold">{title}</p>
        {children && <div className="text-sm leading-relaxed">{children}</div>}
        {actionLabel && (
          <div className="pt-2.5">
            <Button variant="outline" size="sm" onClick={onAction} className="text-foreground">
              {actionLabel}
            </Button>
          </div>
        )}
      </div>
      {onDismiss && (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="-mt-1 -mr-1 shrink-0"
        >
          <XIcon />
        </Button>
      )}
    </div>
  )
}
