import type { Brand } from "@/components/brand-icons"
import { PersonAvatar } from "@/components/person-avatar"
import { cn } from "@/lib/utils"

const people: { id: string; name: string; channel: Brand }[] = [
  { id: "sofia", name: "Sofia Reyes", channel: "whatsapp" },
  { id: "marcus", name: "Marcus Bell", channel: "telegram" },
  { id: "aisha", name: "Aisha Rahman", channel: "instagram" },
]

export interface WorkspacePreviewProps {
  /** Empty until it is typed. */
  company: string
  /** Up to three questions customers might ask, from the reasons picked. */
  questions: string[]
  /** The person signing up. */
  member?: { name: string; role: string }
  className?: string
}

/** The workspace filling in as onboarding steps are finished. It keeps one size, filled or not. */
export function WorkspacePreview({ company, questions, member, className }: WorkspacePreviewProps) {
  const name = company.trim()
  return (
    <figure
      data-slot="workspace-preview"
      aria-label="Preview of your workspace"
      className={cn("flex w-full max-w-md flex-col overflow-hidden rounded-surface bg-chat-surface text-chat-text shadow-device", className)}
    >
      <div className="flex items-center gap-3 p-5">
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-control bg-art-tint text-lg font-semibold">
          {name ? name[0].toUpperCase() : "?"}
        </span>
        <span className="flex min-w-0 flex-col leading-snug">
          <span className="truncate text-lg font-semibold">{name || "Your business"}</span>
          <span className="text-sm text-chat-meta">Inbox</span>
        </span>
      </div>
      <ul className="flex flex-col border-t border-chat-text/10 p-2">
        {people.map((p, i) => (
          <li key={p.id} className="flex items-center gap-3 rounded-control p-3">
            <PersonAvatar name={p.name} channel={p.channel} />
            <span className="flex min-w-0 flex-1 flex-col leading-snug">
              <span className="text-sm font-semibold">{p.name}</span>
              {questions[i] ? (
                <span key={questions[i]} className="h-5 animate-rise truncate text-sm text-chat-meta">{questions[i]}</span>
              ) : (
                <span aria-hidden className="my-1.5 h-2 w-36 max-w-full rounded-pill bg-chat-text/10" />
              )}
            </span>
          </li>
        ))}
      </ul>
      {member && (
        <div className="flex items-center gap-3 border-t border-chat-text/10 bg-art-tint px-5 py-3.5">
          <PersonAvatar name={member.name} size="sm" />
          <span className="flex min-w-0 flex-col text-sm leading-snug">
            <span className="truncate font-semibold">{member.name}</span>
            <span className="truncate">{member.role}</span>
          </span>
        </div>
      )}
    </figure>
  )
}
