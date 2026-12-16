"use client"

import { SearchIcon } from "lucide-react"
import { useState } from "react"

import { PersonAvatar } from "@/components/person-avatar"
import { Badge } from "@/components/ui/badge"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Skeleton } from "@/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Conversation } from "@/lib/inbox-data"
import { cn } from "@/lib/utils"

type Filter = "all" | "unread" | "you"

/** One conversation: who, on which channel, the last words, and whether it needs a person. */
export function ConversationRow({ conversation, selected = false, onSelect }: { conversation: Conversation; selected?: boolean; onSelect: (id: string) => void }) {
  const last = [...conversation.messages].reverse().find((m) => m.from !== "event")
  return (
    <button
      type="button"
      aria-current={selected ? "true" : undefined}
      onClick={() => onSelect(conversation.id)}
      className={cn(
        "flex w-full items-start gap-3 rounded-surface p-3 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        selected ? "bg-primary-subtle" : "hover:bg-muted"
      )}
    >
      <PersonAvatar person={conversation.person} channel={conversation.channel} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-baseline justify-between gap-2">
          <span className={cn("truncate text-sm", conversation.unread ? "font-semibold" : "font-medium")}>{conversation.name}</span>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{conversation.time}</span>
        </span>
        <span className="flex items-center justify-between gap-2">
          <span className={cn("truncate text-sm", conversation.unread ? "text-foreground" : "text-muted-foreground")}>
            {last && last.from !== "customer" && (last.from === "agent" ? "AI: " : "You: ")}
            {last?.text}
          </span>
          {conversation.unread > 0 && (
            <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-pill bg-primary px-1.5 text-xs font-semibold text-primary-foreground tabular-nums">
              {conversation.unread}
              <span className="sr-only"> unread</span>
            </span>
          )}
        </span>
        {(conversation.sample || conversation.handler === "you") && (
          <span className="flex gap-1.5 pt-1">
            {conversation.handler === "you" && <Badge className="bg-status-warning-subtle text-status-warning-foreground">Needs you</Badge>}
            {conversation.sample && <Badge variant="outline">Sample</Badge>}
          </span>
        )}
      </span>
    </button>
  )
}

export interface ConversationListProps {
  conversations: Conversation[]
  selectedId?: string
  onSelect: (id: string) => void
  loading?: boolean
  className?: string
}

export function ConversationList({ conversations, selectedId, onSelect, loading = false, className }: ConversationListProps) {
  const [filter, setFilter] = useState<Filter>("all")
  const [query, setQuery] = useState("")
  const shown = conversations.filter(
    (c) =>
      (filter === "all" || (filter === "unread" ? c.unread > 0 : c.handler === "you")) &&
      c.name.toLowerCase().includes(query.trim().toLowerCase())
  )
  return (
    <div data-slot="conversation-list" className={cn("flex min-h-0 flex-col", className)}>
      <div className="flex flex-col gap-3 p-4 pb-3">
        <InputGroup className="h-10">
          <InputGroupInput aria-label="Search conversations" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <ToggleGroup
          aria-label="Filter conversations"
          spacing={1}
          value={[filter]}
          onValueChange={(v) => setFilter((v[0] as Filter) ?? "all")}
        >
          <ToggleGroupItem value="all">All</ToggleGroupItem>
          <ToggleGroupItem value="unread">Unread</ToggleGroupItem>
          <ToggleGroupItem value="you">Needs you</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <ul className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 pb-3" aria-label="Conversations" aria-busy={loading}>
        {loading
          ? [0, 1, 2, 3].map((i) => (
              <li key={i} className="flex gap-3 p-3">
                <Skeleton className="size-10 rounded-pill" />
                <span className="flex flex-1 flex-col gap-2 pt-1">
                  <Skeleton className="h-3.5 w-1/2" />
                  <Skeleton className="h-3 w-5/6" />
                </span>
              </li>
            ))
          : shown.map((c) => (
              <li key={c.id}>
                <ConversationRow conversation={c} selected={c.id === selectedId} onSelect={onSelect} />
              </li>
            ))}
        {!loading && shown.length === 0 && (
          <li className="px-3 py-10 text-center text-sm text-muted-foreground">
            {query ? `Nobody called “${query}” here.` : filter === "you" ? "Nothing needs you right now." : "You are all caught up."}
          </li>
        )}
      </ul>
    </div>
  )
}
