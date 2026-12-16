"use client"

import { AgentAvatar } from "@/components/person-avatar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface TestModeBannerProps {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  /** Once the person has tried it, the banner says so. */
  tried?: boolean
  className?: string
}

/** Surfaces the AI Agent test chat, which works before any channel is connected. */
export function TestModeBanner({
  title = "Your AI Agent already works",
  description = "Ask it something in test chat. No channel needed.",
  actionLabel = "Open test chat",
  onAction,
  tried = false,
  className,
}: TestModeBannerProps) {
  return (
    <div data-slot="test-mode-banner" className={cn("flex flex-col gap-4 px-1 py-2 sm:flex-row sm:items-center", className)}>
      <div className="flex min-w-0 flex-1 items-center gap-3.5">
        <AgentAvatar />
        <div className="flex min-w-0 flex-col">
          <p className="text-sm font-semibold">{tried ? "Test chat is open any time" : title}</p>
          <p className="text-sm text-muted-foreground">
            {tried ? "Check new answers before customers see them." : description}
          </p>
        </div>
      </div>
      <Button variant="outline" onClick={onAction} className="min-h-(--target-min) shrink-0 sm:min-h-0">
        {actionLabel}
      </Button>
    </div>
  )
}
