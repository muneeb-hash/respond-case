"use client"

import { Clock3Icon, SearchIcon } from "lucide-react"
import { Fragment, useState, type ReactNode } from "react"

import { AgentAvatar, PersonAvatar } from "@/components/person-avatar"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Skeleton } from "@/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Conversation } from "@/lib/inbox-data"
import { cn } from "@/lib/utils"

const filters = [
  { id: "all", label: "All", test: () => true, empty: "No conversations yet." },
  { id: "you", label: "Yours", test: (c: Conversation) => c.assignee === "you", empty: "Nothing needs you right now." },
  { id: "unassigned", label: "Unassigned", test: (c: Conversation) => !c.assignee, empty: "Everything has an owner." },
]

/** Who answers, small enough to sit at the end of a row. */
function AssigneeMark({ assignee, you }: { assignee?: string; you: string }) {
  if (!assignee) return <span className="shrink-0 text-xs text-muted-foreground">Unassigned</span>
  return (
    <span className="shrink-0">
      {assignee === "agent" ? (
        <AgentAvatar size="sm" className="size-4" />
      ) : (
        <PersonAvatar name={assignee === "you" ? you : assignee} size="xs" />
      )}
      <span className="sr-only">Answered by {assignee === "agent" ? "the AI Agent" : assignee}</span>
    </span>
  )
}

/** One conversation in two lines: who and when, then the last words and who answers. */
export function ConversationRow({
  conversation: c,
  selected = false,
  you = "You",
  onSelect,
}: {
  conversation: Conversation
  selected?: boolean
  /** Your own name, for your initials on the conversations you answer. */
  you?: string
  onSelect: (id: string) => void
}) {
  // An open conversation is a read one.
  const unread = selected ? 0 : c.unread
  const last = [...c.messages].reverse().find((m) => m.from !== "event")
  return (
    <button
      type="button"
      aria-current={selected ? "true" : undefined}
      onClick={() => onSelect(c.id)}
      className={cn(
        "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        selected ? "bg-primary-subtle" : "hover:bg-muted"
      )}
    >
      <PersonAvatar name={c.name} channel={c.channel} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-2">
          <span className={cn("min-w-0 flex-1 truncate text-sm", unread ? "font-semibold" : "font-medium")}>{c.name}</span>
          {c.waiting ? (
            <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-status-warning-foreground tabular-nums">
              <Clock3Icon aria-hidden className="size-3" />
              <span className="sr-only">Waiting for </span>
              {c.time}
            </span>
          ) : (
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{c.time}</span>
          )}
        </span>
        <span className="flex items-center gap-2">
          <span dir="auto" className={cn("min-w-0 flex-1 truncate text-left text-sm", unread ? "text-foreground" : "text-muted-foreground")}>
            {last?.from === "teammate" && `${c.assignee === "you" || !c.assignee ? "You" : c.assignee.split(" ")[0]}: `}
            {last?.text}
          </span>
          {unread > 0 && (
            <span className="grid h-4 min-w-4 shrink-0 place-items-center rounded-pill bg-primary px-1 text-xs leading-none font-semibold text-primary-foreground tabular-nums">
              {unread}
              <span className="sr-only"> unread</span>
            </span>
          )}
          <AssigneeMark assignee={c.assignee} you={you} />
        </span>
      </span>
    </button>
  )
}

export interface ConversationListProps {
  conversations: Conversation[]
  selectedId?: string
  onSelect: (id: string) => void
  /** The page title, next to the search. */
  title?: string
  you?: string
  /** Sits beside the one "Sample conversations" label, e.g. a way to connect a channel. */
  sampleAction?: ReactNode
  loading?: boolean
  className?: string
}

/** Search, three filters with counts, and the rows. Samples are labelled once, above the first of them. */
export function ConversationList({ conversations, selectedId, onSelect, title = "Inbox", you, sampleAction, loading = false, className }: ConversationListProps) {
  const [filter, setFilter] = useState("all")
  const [query, setQuery] = useState("")
  const active = filters.find((f) => f.id === filter) ?? filters[0]
  const shown = conversations.filter((c) => active.test(c) && c.name.toLowerCase().includes(query.trim().toLowerCase()))
  const firstSample = shown.find((c) => c.sample)?.id
  return (
    <div data-slot="conversation-list" className={cn("flex min-h-0 flex-col", className)}>
      <div className="flex h-12 shrink-0 items-center gap-4 border-b px-4">
        <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
        <InputGroup className="ml-auto h-8 max-w-44 max-sm:h-10">
          <InputGroupInput className="text-sm" aria-label="Search conversations" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </div>
      <ToggleGroup
        aria-label="Filter conversations"
        spacing={1}
        value={[filter]}
        onValueChange={(v) => setFilter(v[0] ?? "all")}
        className="shrink-0 px-2 py-1.5"
      >
        {filters.map((f) => (
          <ToggleGroupItem key={f.id} value={f.id} size="sm" className="max-sm:h-10">
            {f.label}
            <span className="font-normal text-muted-foreground tabular-nums">{conversations.filter(f.test).length}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <ul className="flex min-h-0 flex-1 flex-col overflow-y-auto border-t" aria-label="Conversations" aria-busy={loading}>
        {loading
          ? [0, 1, 2, 3, 4, 5].map((i) => (
              <li key={i} className="flex items-center gap-3 border-b border-border/60 px-4 py-2.5">
                <Skeleton className="size-8 rounded-pill" />
                <span className="flex h-10 flex-1 flex-col justify-center gap-2.5">
                  <Skeleton className="h-2.5 w-1/2" />
                  <Skeleton className="h-2.5 w-5/6" />
                </span>
              </li>
            ))
          : shown.map((c) => (
              <Fragment key={c.id}>
                {c.id === firstSample && (
                  <li className="flex min-h-9 items-center justify-between gap-2 border-b border-border/60 bg-muted px-4 text-xs text-muted-foreground">
                    Sample conversations
                    {sampleAction}
                  </li>
                )}
                <li className="border-b border-border/60">
                  <ConversationRow conversation={c} selected={c.id === selectedId} you={you} onSelect={onSelect} />
                </li>
              </Fragment>
            ))}
        {!loading && shown.length === 0 && (
          <li className="px-4 py-10 text-center text-sm text-muted-foreground">{query ? `Nobody called “${query}” here.` : active.empty}</li>
        )}
      </ul>
    </div>
  )
}
