"use client"

import { ArrowUpIcon, SparklesIcon } from "lucide-react"
import { useState } from "react"

import type { Brand } from "@/components/brand-icons"
import { TypingDots } from "@/components/channel-phone"
import { AgentAvatar, PersonAvatar, type PersonId } from "@/components/person-avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Message, MessageAvatar, MessageContent, MessageFooter } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import type { InboxMessage } from "@/lib/inbox-data"
import { cn } from "@/lib/utils"

export interface ChatThreadProps {
  messages: InboxMessage[]
  /** The customer's portrait. */
  person: PersonId
  channel?: Brand
  agentName?: string
  typing?: boolean
  className?: string
}

/** One conversation. Customers on the left, your side on the right, and AI replies always labelled. */
export function ChatThread({ messages, person, channel, agentName = "AI Agent", typing = false, className }: ChatThreadProps) {
  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller data-slot="chat-thread" className={cn("min-h-0 flex-1", className)}>
        <MessageScrollerViewport>
          <MessageScrollerContent className="justify-end gap-4 p-4 md:p-6">
            {messages.map((m) => (
              <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={m.from === "customer"}>
                {m.from === "event" ? (
                  <Marker variant="separator">
                    <MarkerIcon>
                      <SparklesIcon />
                    </MarkerIcon>
                    <MarkerContent>{m.text}</MarkerContent>
                  </Marker>
                ) : (
                  <Message align={m.from === "customer" ? "start" : "end"} className={cn((!m.time || m.time === "Now") && "animate-pop")}>
                    <MessageAvatar className="overflow-visible bg-transparent">
                      {m.from === "agent" ? (
                        <AgentAvatar size="sm" />
                      ) : (
                        <PersonAvatar size="sm" person={m.from === "customer" ? person : "you"} channel={m.from === "customer" ? channel : undefined} />
                      )}
                    </MessageAvatar>
                    <MessageContent>
                      <Bubble
                        variant={m.from === "customer" ? "secondary" : m.from === "agent" ? "tinted" : "default"}
                        align={m.from === "customer" ? "start" : "end"}
                      >
                        <BubbleContent>{m.text}</BubbleContent>
                      </Bubble>
                      <MessageFooter>
                        {m.from === "agent" ? `${agentName}, AI` : m.from === "teammate" ? "You" : null}
                        {m.time && m.from !== "customer" ? ` · ${m.time}` : m.time}
                      </MessageFooter>
                    </MessageContent>
                  </Message>
                )}
              </MessageScrollerItem>
            ))}
            {typing && (
              <MessageScrollerItem messageId="typing">
                <Message align="end">
                  <MessageAvatar className="bg-transparent">
                    <AgentAvatar size="sm" />
                  </MessageAvatar>
                  <MessageContent>
                    <Bubble variant="tinted" align="end">
                      <BubbleContent>
                        <TypingDots className="h-5" />
                      </BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            )}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}

export interface MessageComposerProps {
  onSend: (text: string) => void
  placeholder?: string
  /** One line about who sees this message. */
  note?: string
  disabled?: boolean
  className?: string
}

export function MessageComposer({ onSend, placeholder = "Write a reply", note, disabled = false, className }: MessageComposerProps) {
  const [text, setText] = useState("")
  function send() {
    const t = text.trim()
    if (!t || disabled) return
    onSend(t)
    setText("")
  }
  return (
    <form
      data-slot="message-composer"
      className={className}
      onSubmit={(e) => {
        e.preventDefault()
        send()
      }}
    >
      <InputGroup>
        <InputGroupTextarea
          aria-label={placeholder}
          placeholder={placeholder}
          rows={1}
          className="min-h-11 px-4 pt-3"
          value={text}
          disabled={disabled}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              send()
            }
          }}
        />
        <InputGroupAddon align="block-end" className="justify-between pl-4">
          <InputGroupText className="text-xs font-normal">{note ?? (disabled ? null : "Enter to send")}</InputGroupText>
          <InputGroupButton type="submit" variant={text.trim() ? "default" : "secondary"} size="icon-sm" aria-label="Send" disabled={disabled} className="rounded-pill">
            <ArrowUpIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  )
}
