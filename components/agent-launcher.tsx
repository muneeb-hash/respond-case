"use client"

import { XIcon } from "lucide-react"
import { useRef, type ReactNode } from "react"

import { AgentAvatar } from "@/components/person-avatar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export interface AgentLauncherProps {
  agentName: string
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The chat itself, usually AgentChatPanel. */
  children: ReactNode
  className?: string
}

/** Floating button, bottom right. Opens the AI Agent chat over any screen. */
export function AgentLauncher({ agentName, open, onOpenChange, children, className }: AgentLauncherProps) {
  const name = agentName || "your AI Agent"
  const popup = useRef<HTMLDivElement>(null)
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        data-slot="agent-launcher"
        aria-label={open ? `Close chat with ${name}` : `Chat with ${name}`}
        className={cn(
          "grid size-14 place-items-center rounded-pill shadow-float transition-transform duration-200 ease-(--ease-out-expo) outline-none hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-100",
          open && "bg-foreground text-background",
          className
        )}
      >
        {open ? <XIcon aria-hidden className="size-6" /> : <AgentAvatar className="size-14" />}
      </PopoverTrigger>
      <PopoverContent
        ref={popup}
        side="top"
        align="end"
        sideOffset={12}
        aria-label={`Chat with ${name}`}
        initialFocus={() => popup.current?.querySelector("textarea") ?? true}
        className="h-[min(34rem,calc(100svh-8rem))] w-[min(24rem,calc(100vw-2rem))] gap-0 overflow-hidden rounded-panel p-0 shadow-device"
      >
        {children}
      </PopoverContent>
    </Popover>
  )
}
