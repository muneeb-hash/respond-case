"use client"

import { XIcon } from "lucide-react"
import { useRef, type ReactNode } from "react"

import { HelperAvatar } from "@/components/person-avatar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export interface HelpLauncherProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The chat itself, a ChatPanel. */
  children: ReactNode
  className?: string
}

/** Floating button, bottom right. Opens help from Ava over any screen. */
export function HelpLauncher({ open, onOpenChange, children, className }: HelpLauncherProps) {
  const popup = useRef<HTMLDivElement>(null)
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        data-slot="help-launcher"
        aria-label={open ? "Close help" : "Ask Ava for help"}
        className={cn(
          "grid size-12 place-items-center rounded-pill shadow-float transition-transform duration-200 ease-(--ease-out-expo) outline-none hover:scale-103 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-100",
          open && "bg-foreground text-background",
          className
        )}
      >
        {open ? <XIcon aria-hidden className="size-5" /> : <HelperAvatar className="size-12" />}
      </PopoverTrigger>
      <PopoverContent
        ref={popup}
        side="top"
        align="end"
        sideOffset={12}
        aria-label="Help from Ava"
        initialFocus={() => popup.current?.querySelector("textarea") ?? true}
        className="h-[min(var(--chat-panel-height),calc(100svh-8rem))] w-[min(24rem,calc(100vw-2rem))] gap-0 overflow-hidden rounded-surface p-0 shadow-device"
      >
        {children}
      </PopoverContent>
    </Popover>
  )
}
