import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * The frame around channel setup: the task on the left, the result on the right
 * and, for steps that have news to report, a status line along the bottom. The
 * panel keeps the same size through every step, with or without that line.
 */
export function SetupPanel({ children, status, aside, className }: { children: ReactNode; status?: ReactNode; aside?: ReactNode; className?: string }) {
  return (
    <div
      data-slot="setup-panel"
      className={cn("overflow-hidden rounded-panel bg-card shadow-raised ring-1 ring-border lg:grid lg:grid-cols-[minmax(0,1fr)_20rem]", className)}
    >
      <div className="flex min-h-(--setup-height-phone) sm:min-h-(--setup-height) min-w-0 flex-col">
        <div className="flex flex-1 flex-col p-5 sm:p-8">{children}</div>
        {status}
      </div>
      {aside && <div className="relative hidden items-center justify-center overflow-hidden lg:flex">{aside}</div>}
    </div>
  )
}
