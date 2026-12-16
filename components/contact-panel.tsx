import { SparklesIcon } from "lucide-react"

import { ChannelIcon } from "@/components/brand-icons"
import { PersonAvatar } from "@/components/person-avatar"
import { Badge } from "@/components/ui/badge"
import { catalogById } from "@/lib/channel-catalog"
import type { Conversation } from "@/lib/inbox-data"
import { cn } from "@/lib/utils"

const stages = ["New lead", "Hot lead", "Customer"] as const

/** Who this is and where things stand, so nobody has to read the thread to catch up. */
export function ContactPanel({ conversation: c, className }: { conversation: Conversation; className?: string }) {
  const stage = stages.indexOf(c.stage)
  return (
    <aside data-slot="contact-panel" aria-label={`About ${c.name}`} className={cn("flex flex-col gap-6 overflow-y-auto p-5", className)}>
      <div className="flex items-center gap-4">
        <PersonAvatar person={c.person} size="lg" />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="truncate text-base font-semibold">{c.name}</p>
          <p className="truncate text-sm text-muted-foreground">{c.location}</p>
          {c.sample && <Badge variant="outline">Sample contact</Badge>}
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-surface bg-primary-subtle p-4">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-status-info-foreground">
          <SparklesIcon aria-hidden className="size-4" />
          Catch up
        </p>
        <p className="text-sm leading-relaxed">{c.summary}</p>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-semibold">Stage</h3>
        <ol className="grid grid-cols-3 gap-1.5">
          {stages.map((s, i) => (
            <li key={s} aria-current={i === stage ? "step" : undefined} className="flex flex-col gap-1.5">
              <span className={cn("h-(--progress-height) rounded-pill", i <= stage ? "bg-primary" : "bg-progress-track")} />
              <span className={cn("text-xs", i === stage ? "font-semibold" : "text-muted-foreground")}>{s}</span>
            </li>
          ))}
        </ol>
      </div>

      <dl className="flex flex-col gap-3 border-t pt-5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted-foreground">Channel</dt>
          <dd className="flex items-center gap-2 font-medium">
            <ChannelIcon brand={c.channel} size="xs" />
            {c.channel === "meta" ? "Meta" : catalogById[c.channel].name}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted-foreground">Contact</dt>
          <dd className="truncate font-medium">{c.contact}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-muted-foreground">Answered by</dt>
          <dd className="font-medium">{c.handler === "agent" ? "AI Agent" : "You"}</dd>
        </div>
      </dl>
    </aside>
  )
}
