"use client"

import { RotateCcwIcon } from "lucide-react"
import type { ReactNode } from "react"

import { ChatThread, MessageComposer } from "@/components/chat-thread"
import { AgentAvatar } from "@/components/person-avatar"
import { Button } from "@/components/ui/button"
import type { InboxMessage } from "@/lib/inbox-data"
import { cn } from "@/lib/utils"

export interface AgentChatPanelProps {
  agentName: string
  messages: InboxMessage[]
  typing?: boolean
  /** Questions to start from, shown while the chat is empty. */
  starters: string[]
  onAsk: (text: string) => void
  onClear: () => void
  /** Extra header buttons, e.g. a link to the agent's settings. */
  actions?: ReactNode
  className?: string
}

/** A private chat with the AI Agent. Used by the floating button and the AI Agent page. */
export function AgentChatPanel({ agentName, messages, typing = false, starters, onAsk, onClear, actions, className }: AgentChatPanelProps) {
  const name = agentName || "your AI Agent"
  return (
    <div data-slot="agent-chat-panel" className={cn("flex min-h-0 flex-col overflow-hidden bg-card text-card-foreground", className)}>
      <div className="flex items-center gap-3 border-b px-4 py-3">
        <AgentAvatar />
        <div className="flex min-w-0 flex-1 flex-col leading-snug">
          <h2 className="truncate text-base font-semibold">Test chat with {name}</h2>
          <p className="truncate text-sm text-muted-foreground">Customers never see this</p>
        </div>
        <div className="flex items-center">
          <Button variant="ghost" size="icon-sm" aria-label="Clear chat" disabled={!messages.length || typing} onClick={onClear}>
            <RotateCcwIcon />
          </Button>
          {actions}
        </div>
      </div>
      {messages.length === 0 ? (
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-4 overflow-y-auto p-4">
          <p className="max-w-[24ch] text-xl leading-tight font-semibold tracking-tight">Ask what a customer would ask.</p>
          <div className="flex flex-wrap gap-2">
            {starters.map((q) => (
              <Button key={q} variant="outline" size="sm" onClick={() => onAsk(q)}>
                {q}
              </Button>
            ))}
          </div>
        </div>
      ) : (
        <ChatThread messages={messages} person="you" agentName={agentName} typing={typing} />
      )}
      <MessageComposer className="p-4 pt-0" placeholder="Ask a question" onSend={onAsk} disabled={typing} />
    </div>
  )
}
