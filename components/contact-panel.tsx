import type { ReactNode } from "react"

import { ChannelIcon } from "@/components/brand-icons"
import { AgentAvatar, PersonAvatar } from "@/components/person-avatar"
import { Badge } from "@/components/ui/badge"
import { catalogById } from "@/lib/channel-catalog"
import type { Conversation } from "@/lib/inbox-data"
import { cn } from "@/lib/utils"

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 py-1.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">{children}</dd>
    </div>
  )
}

export interface ContactPanelProps {
  conversation: Conversation
  agentName?: string
  /** Your own name, for your initials. */
  you?: string
  className?: string
}

/** Who this is and where things stand, so nobody has to read the thread to catch up. */
export function ContactPanel({ conversation: c, agentName = "AI Agent", you = "You", className }: ContactPanelProps) {
  return (
    <aside data-slot="contact-panel" aria-label={`About ${c.name}`} className={cn("flex flex-col overflow-y-auto text-sm", className)}>
      <div className="flex min-h-12 items-center border-b px-4">
        <h2 className="text-sm font-semibold">Contact</h2>
      </div>
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <PersonAvatar name={c.name} size="lg" />
        <div className="flex min-w-0 flex-col">
          <p className="line-clamp-2 text-base font-semibold wrap-anywhere">{c.name}</p>
          <p className="truncate text-muted-foreground">{c.location}</p>
        </div>
      </div>
      <dl className="border-b px-4 pb-3">
        <Row label="Channel">
          <ChannelIcon brand={c.channel} size="xs" />
          {c.channel === "meta" ? "Meta" : catalogById[c.channel].name}
        </Row>
        <Row label="Reach at">
          <span className="truncate" title={c.contact}>{c.contact}</span>
        </Row>
        <Row label="Assigned to">
          {c.assignee === "agent" ? <AgentAvatar size="sm" className="size-4" /> : c.assignee && <PersonAvatar name={c.assignee === "you" ? you : c.assignee} size="xs" />}
          {c.assignee === "agent" ? agentName : c.assignee === "you" ? "You" : (c.assignee ?? "Nobody yet")}
        </Row>
        <Row label="Stage">{c.stage}</Row>
        <Row label="Language">{c.language}</Row>
        {c.tags && (
          <Row label="Tags">
            {c.tags.map((t) => (
              <Badge key={t} variant="secondary">{t}</Badge>
            ))}
          </Row>
        )}
      </dl>
      <div className="flex flex-col gap-1.5 p-4">
        <h3 className="font-semibold">Summary</h3>
        <p className="leading-relaxed text-pretty">{c.summary}</p>
        <p className="text-xs text-muted-foreground">Written by AI</p>
      </div>
    </aside>
  )
}
