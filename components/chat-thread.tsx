"use client"

import { ArrowUpIcon } from "lucide-react"
import { useState, type ReactNode } from "react"

import { TypingDots } from "@/components/channel-phone"
import { AgentAvatar, PersonAvatar } from "@/components/person-avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group"
import { Marker, MarkerContent } from "@/components/ui/marker"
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
  /** The customer, for their initials. */
  name: string
  agentName?: string
  /** Its mark, when it is not one of your own agents. */
  agentAvatar?: ReactNode
  /** Who writes when a person answers. */
  teammate?: string
  /** True when that person is you. */
  mine?: boolean
  typing?: boolean
  className?: string
}

/**
 * One conversation. Customers on the left, your side on the right. Messages sent
 * in a row read as one turn: one face and one time, under the last of them.
 */
export function ChatThread({ messages, name, agentName = "AI Agent", agentAvatar = <AgentAvatar size="sm" />, teammate = "You", mine = true, typing = false, className }: ChatThreadProps) {
  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller data-slot="chat-thread" className={cn("min-h-0 flex-1", className)}>
        <MessageScrollerViewport>
          <MessageScrollerContent className="justify-end gap-1 p-4 md:px-6">
            {messages.map((m, i) => {
              const startsTurn = messages[i - 1]?.from !== m.from || Boolean(m.day)
              const endsTurn = messages[i + 1]?.from !== m.from || Boolean(messages[i + 1]?.day)
              const customer = m.from === "customer"
              return (
                <MessageScrollerItem key={m.id} messageId={m.id} scrollAnchor={customer} className={cn(startsTurn && i > 0 && "mt-3")}>
                  {m.day && (
                    <Marker variant="separator" className="mb-4 text-xs">
                      <MarkerContent>{m.day}</MarkerContent>
                    </Marker>
                  )}
                  {m.from === "event" ? (
                    <Marker className="justify-center text-xs">
                      <MarkerContent>{m.text}</MarkerContent>
                    </Marker>
                  ) : (
                    <Message align={customer ? "start" : "end"} className={cn((!m.time || m.time === "Now") && "animate-pop")}>
                      <MessageAvatar className="w-6 min-w-6 overflow-visible bg-transparent">
                        {endsTurn &&
                          (m.from === "agent" ? agentAvatar : <PersonAvatar size="sm" name={customer ? name : teammate} />)}
                      </MessageAvatar>
                      <MessageContent>
                        <Bubble variant={customer ? "secondary" : m.from === "agent" ? "tinted" : "default"} align={customer ? "start" : "end"}>
                          <BubbleContent dir="auto">{m.text}</BubbleContent>
                        </Bubble>
                        {endsTurn && (
                          <MessageFooter className="px-0.5 font-normal">
                            {[m.from === "agent" ? `${agentName}, AI` : customer ? null : mine ? "You" : teammate, m.time].filter(Boolean).join(" · ")}
                          </MessageFooter>
                        )}
                      </MessageContent>
                    </Message>
                  )}
                </MessageScrollerItem>
              )
            })}
            {typing && (
              <MessageScrollerItem messageId="typing" className="mt-3">
                <Message align="end">
                  <MessageAvatar className="w-6 min-w-6 bg-transparent">
                    {agentAvatar}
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
          className="min-h-10 px-3 pt-2.5"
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
        <InputGroupAddon align="block-end" className="justify-between pl-3">
          <InputGroupText className="text-xs font-normal">{note ?? (disabled ? null : "Enter to send")}</InputGroupText>
          <InputGroupButton type="submit" variant={text.trim() ? "default" : "secondary"} size="icon-sm" aria-label="Send" disabled={disabled}>
            <ArrowUpIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  )
}
