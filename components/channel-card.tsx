import { CheckIcon } from "lucide-react"

import { ChannelIcon, type Brand } from "@/components/brand-icons"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface ChannelCardProps {
  channel: Brand
  name: string
  /** What the channel does for you, in one short sentence. */
  description: string
  /** A reason to pick it, e.g. "Quickest". Use it on one card only. */
  badge?: string
  /** Set while setup is under way. */
  progress?: { done: number; total: number }
  connected?: boolean
  /** The connected number or bot. It replaces the description. */
  address?: string
  onSelect?: () => void
  className?: string
}

/** One channel in the list: logo, name, what it does, one button. Every card has the same shape. */
export function ChannelCard({ channel, name, description, badge, progress, connected = false, address, onSelect, className }: ChannelCardProps) {
  const verb = connected ? "View" : progress ? "Continue" : "Connect"
  return (
    <article
      data-slot="channel-card"
      className={cn("flex h-full flex-col gap-3 rounded-panel bg-card p-5 shadow-raised ring-1 ring-border", className)}
    >
      <div className="flex min-h-11 items-center gap-3">
        <ChannelIcon brand={channel} className="rounded-pill" />
        <h3 className="min-w-0 flex-1 leading-snug font-semibold tracking-tight">{name}</h3>
      </div>
      {/* Two lines for every card, so the buttons line up. */}
      <p className="min-h-[2lh] text-sm leading-relaxed text-pretty text-muted-foreground">{connected && address ? address : description}</p>
      <div className="mt-auto flex items-center justify-between gap-2">
        <Button variant={progress && !connected ? "default" : "outline"} onClick={onSelect}>
          {verb}
          <span className="sr-only">{name}</span>
        </Button>
        {connected ? (
          <Badge className="bg-status-success-subtle text-status-success-foreground">
            <CheckIcon data-icon="inline-start" />
            Connected
          </Badge>
        ) : progress ? (
          <Badge className="bg-primary-subtle text-status-info-foreground">
            {progress.done} of {progress.total} done
          </Badge>
        ) : (
          badge && <Badge className="bg-primary-subtle text-status-info-foreground">{badge}</Badge>
        )}
      </div>
    </article>
  )
}
