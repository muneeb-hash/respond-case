import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export interface SetupPanelProps {
  children: ReactNode
  /** A StatusLine, for steps that have news to report. */
  status?: ReactNode
  /** What helps with this step: Prerequisites at the top, HelpLinks at the bottom. */
  aside?: ReactNode
  className?: string
}

/**
 * The frame around channel setup: the task in a card, and beside it what helps
 * to finish it. The card keeps its height from step to step, and the whole page
 * fits one screen.
 */
export function SetupPanel({ children, status, aside, className }: SetupPanelProps) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-[minmax(0,1fr)_var(--notes-width)] lg:gap-8 xl:gap-16", className)}>
      <div data-slot="setup-panel" className="flex min-h-(--setup-height-phone) min-w-0 flex-col overflow-hidden rounded-surface bg-card ring-1 ring-border sm:min-h-(--setup-height)">
        <div className="flex flex-1 flex-col p-5 xl:p-8 roomy:p-10">{children}</div>
        {status}
      </div>
      {aside && <div className="grid content-start gap-6 sm:grid-cols-2 lg:flex lg:flex-col lg:justify-between lg:py-5 xl:py-8 roomy:py-10">{aside}</div>}
    </div>
  )
}
