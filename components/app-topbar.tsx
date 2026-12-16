import Link from "next/link"
import type { ReactNode } from "react"

import { Logo } from "@/components/brand-icons"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

export interface AppTopbarProps {
  /** Where the logo goes: Get started during setup, Home after it. */
  homeHref: string
  /** The search, kept in the middle of the window. */
  search: ReactNode
  /** Help and other actions, on the right. */
  children?: ReactNode
  className?: string
}

/** One bar across the whole app, above the sidebar and the page. */
export function AppTopbar({ homeHref, search, children, className }: AppTopbarProps) {
  return (
    <header
      data-slot="app-topbar"
      className={cn(
        "sticky top-0 z-20 flex h-(--topbar-height) shrink-0 items-center gap-1 border-b bg-sidebar px-2 md:grid md:grid-cols-[1fr_minmax(0,32rem)_1fr] md:gap-4 md:border-b-0 md:px-4",
        className
      )}
    >
      <div className="flex items-center gap-1">
        <SidebarTrigger aria-label="Toggle menu" className="size-10 md:hidden" />
        <Link href={homeHref} className="rounded-control px-1.5 py-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <Logo compact />
        </Link>
      </div>
      <div className="ml-auto md:ml-0">{search}</div>
      <div className="flex items-center justify-end gap-1">{children}</div>
    </header>
  )
}
