"use client"

import { RotateCcwIcon } from "lucide-react"
import type { ReactNode } from "react"

import { ChatThread, MessageComposer } from "@/components/chat-thread"
import { Button } from "@/components/ui/button"
import type { InboxMessage } from "@/lib/inbox-data"
import { cn } from "@/lib/utils"

export interface ChatPanelProps {
  /** Who answers. */
  agentName: string
  /** Their mark, beside the title and every answer. */
  avatar: (size: "sm" | "md") => ReactNode
  title: string
  /** One line about what this chat is, e.g. who can see it. */
  description: string
  /** Said while the chat is empty, above the first questions. */
  prompt: string
  /** Your own name, for your initials. */
  userName?: string
  messages: InboxMessage[]
  typing?: boolean
  /** Questions to start from, shown while the chat is empty. */
  starters: string[]
  onAsk: (text: string) => void
  onClear: () => void
  className?: string
}

/**
 * A private chat with something that answers by itself. The AI Agent page uses
 * it to test your agent; the floating button uses it to ask Ava for help.
 */
export function ChatPanel({ agentName, avatar, title, description, prompt, userName = "You", messages, typing = false, starters, onAsk, onClear, className }: ChatPanelProps) {
  return (
    <div data-slot="chat-panel" className={cn("flex min-h-0 flex-col overflow-hidden bg-card text-card-foreground", className)}>
      <div className="flex items-center gap-3 border-b px-4 py-3">
        {avatar("md")}
        <div className="flex min-w-0 flex-1 flex-col leading-snug">
          <h2 className="truncate text-base font-semibold">{title}</h2>
          <p className="truncate text-sm text-muted-foreground">{description}</p>
        </div>
        <Button variant="ghost" size="icon" aria-label="Clear chat" disabled={!messages.length || typing} onClick={onClear}>
          <RotateCcwIcon />
        </Button>
      </div>
      {messages.length === 0 ? (
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-4 overflow-y-auto p-4">
          <p className="max-w-prompt text-lg leading-tight font-semibold tracking-tight">{prompt}</p>
          <div className="flex flex-wrap gap-2">
            {starters.map((q) => (
              <Button key={q} variant="outline" onClick={() => onAsk(q)}>
                {q}
              </Button>
            ))}
          </div>
        </div>
      ) : (
        <ChatThread messages={messages} name={userName} agentName={agentName} agentAvatar={avatar("sm")} typing={typing} />
      )}
      <MessageComposer className="p-4 pt-0" placeholder="Ask a question" onSend={onAsk} disabled={typing} />
    </div>
  )
}
