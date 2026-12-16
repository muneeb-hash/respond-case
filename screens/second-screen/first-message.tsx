"use client"

import { ArrowLeftIcon, SparklesIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"

import { Artwork } from "@/components/artwork"
import { ChannelPhone } from "@/components/channel-phone"
import { ChatThread, MessageComposer } from "@/components/chat-thread"
import { ContactPanel } from "@/components/contact-panel"
import { ConversationList } from "@/components/conversation-list"
import { ErrorWithRetry } from "@/components/error-with-retry"
import { PersonAvatar } from "@/components/person-avatar"
import { StatusBanner } from "@/components/status-banner"
import { Button } from "@/components/ui/button"
import { agentReply } from "@/lib/agent"
import { channels } from "@/lib/channels"
import { firstConversation, sampleConversations, type Handler, type InboxMessage } from "@/lib/inbox-data"
import { useSetup } from "@/lib/setup-store"
import { cn } from "@/lib/utils"

/**
 * Task 3 screen: the Inbox before, during and after the first message.
 * Built only from the system's components.
 */
export function FirstMessageScreen({ chatId }: { chatId?: string }) {
  const router = useRouter()
  const { state, ready, receiveFirstMessage } = useSetup()
  const live = state.connected[0]
  const waiting = Boolean(live) && !state.firstMessage
  const [selectedId, setSelectedId] = useState(chatId ?? (state.firstMessage ? "first" : "sofia"))
  /** Phones show one pane at a time. */
  const [openOnPhone, setOpenOnPhone] = useState(Boolean(chatId))
  const [handlers, setHandlers] = useState<Record<string, Handler>>({})
  const [sent, setSent] = useState<Record<string, InboxMessage[]>>({})
  const [read, setRead] = useState<string[]>(chatId ? [chatId] : [])
  const [replied, setReplied] = useState(state.firstMessage)
  const [waitedLong, setWaitedLong] = useState(false)
  const [checking, setChecking] = useState(false)

  // After a while with no message, help instead of leaving people guessing.
  useEffect(() => {
    if (!waiting) return
    const t = window.setTimeout(() => setWaitedLong(true), 15000)
    return () => window.clearTimeout(t)
  }, [waiting])

  // The first message lands, then the agent answers while you watch.
  useEffect(() => {
    if (!state.firstMessage || replied) return
    const t = window.setTimeout(() => setReplied(true), 2200)
    return () => window.clearTimeout(t)
  }, [state.firstMessage, replied])

  const conversations = useMemo(() => {
    const base =
      live && state.firstMessage
        ? [
            firstConversation({
              name: state.account?.name ?? "You",
              channel: live,
              contact: "Your phone",
              reply: agentReply("Are you open on Saturday?", state.agent),
              replied,
            }),
            ...sampleConversations,
          ]
        : sampleConversations
    return base.map((c) => ({
      ...c,
      handler: handlers[c.id] ?? c.handler,
      unread: read.includes(c.id) ? 0 : c.unread,
      messages: [...c.messages, ...(sent[c.id] ?? [])],
    }))
  }, [live, state.firstMessage, state.account, state.agent, replied, handlers, read, sent])

  if (!ready) return null

  const current =
    conversations.find((c) => c.id === (state.firstMessage && selectedId === "sofia" && !read.includes("sofia") ? "first" : selectedId)) ??
    conversations[0]
  const typing = current.id === "first" && !replied

  function takeOver(id: string, next: Handler) {
    setHandlers((h) => ({ ...h, [id]: next }))
  }

  const list = (
    <ConversationList
      conversations={conversations}
      selectedId={waiting ? undefined : current.id}
      onSelect={(id) => {
        setSelectedId(id)
        setRead((r) => [...r, id])
        setOpenOnPhone(true)
      }}
      className="min-h-0 flex-1"
    />
  )

  return (
    <div className="flex h-full min-h-0">
      <h1 className="sr-only">Inbox</h1>
      <div className={cn("min-h-0 w-full flex-col border-r md:flex md:w-80 md:shrink-0", openOnPhone ? "hidden" : "flex")}>
        {!live && (
          <StatusBanner
            variant="info"
            title="These are samples"
            actionLabel="Connect a channel"
            onAction={() => router.push("/channels/connect")}
            className="m-3 mb-0"
          >
            Click around. Your own messages replace them.
          </StatusBanner>
        )}
        {waiting && (
          <StatusBanner variant="pending" title={`Listening on ${channels[live].name}`} className="m-3 mb-0 md:hidden">
            Message {state.address[live] ?? "your channel"} from your own phone. It appears here on its own.
          </StatusBanner>
        )}
        {list}
      </div>

      {waiting && !openOnPhone ? (
        <section className="relative hidden min-w-0 flex-1 overflow-y-auto md:block" aria-labelledby="waiting-title">
          <div className="relative flex min-h-full flex-col items-center justify-center gap-10 overflow-hidden p-8 xl:flex-row xl:gap-16">
            <Artwork tone={live} />
            <ChannelPhone
              channel={live}
              businessName={state.account?.company ?? "Your business"}
              address={state.address[live]}
              messages={[{ id: "1", from: "customer", text: "Hi, are you open on Saturday?" }]}
              className="relative shrink-0"
            />
            <div className="relative flex w-full max-w-sm flex-col gap-5 rounded-panel bg-card p-7 shadow-float">
              <div className="flex flex-col gap-2">
                <h2 id="waiting-title" className="text-2xl leading-tight font-semibold tracking-tight">
                  Send yourself a message
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Write to <span className="font-semibold text-foreground">{state.address[live] ?? `your ${channels[live].name}`}</span> from
                  your own phone. It appears here on its own.
                </p>
              </div>
              {waitedLong ? (
                <ErrorWithRetry
                  title="Nothing yet?"
                  cause="Most often the message came from the number you just connected. A number cannot message itself."
                  nextStep="Try from another phone."
                  retryLabel="Check again"
                  retrying={checking}
                  onRetry={() => {
                    setChecking(true)
                    window.setTimeout(() => setChecking(false), 1200)
                  }}
                />
              ) : (
                <StatusBanner variant="pending" title={`Listening on ${channels[live].name}`} />
              )}
              <Button variant="outline" onClick={receiveFirstMessage}>
                Prototype: pretend I sent it
              </Button>
            </div>
          </div>
        </section>
      ) : (
        <section className={cn("min-w-0 flex-1 flex-col md:flex", openOnPhone ? "flex" : "hidden")} aria-label={`Conversation with ${current.name}`}>
          <div className="flex items-center gap-3 border-b px-4 py-3 md:px-6">
            <Button variant="ghost" size="icon-sm" aria-label="Back to conversations" className="-ml-2 md:hidden" onClick={() => setOpenOnPhone(false)}>
              <ArrowLeftIcon />
            </Button>
            <PersonAvatar person={current.person} channel={current.channel} />
            <div className="flex min-w-0 flex-1 flex-col leading-snug">
              <h2 className="truncate font-semibold">{current.name}</h2>
              <p className="truncate text-sm text-muted-foreground">
                {current.handler === "agent" ? `${state.agent.name} is answering` : "You are answering"}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => takeOver(current.id, current.handler === "agent" ? "you" : "agent")}
            >
              {current.handler === "agent" ? (
                "Take over"
              ) : (
                <>
                  <SparklesIcon data-icon="inline-start" />
                  Hand to {state.agent.name}
                </>
              )}
            </Button>
          </div>
          <ChatThread
            key={current.id}
            messages={current.messages}
            person={current.person}
            channel={current.channel}
            agentName={state.agent.name}
            typing={typing}
          />
          <MessageComposer
            key={`${current.id}-composer`}
            className="p-4 pt-0 md:px-6 md:pb-5"
            placeholder={`Reply to ${current.name.split(" ")[0]}`}
            note={current.sample ? "Sample chat. Nothing is sent." : "Enter to send"}
            onSend={(text) => {
              takeOver(current.id, "you")
              setSent((s) => ({
                ...s,
                [current.id]: [...(s[current.id] ?? []), { id: crypto.randomUUID(), from: "teammate", text, time: "Now" }],
              }))
            }}
          />
        </section>
      )}
      {!(waiting && !openOnPhone) && (
        <ContactPanel conversation={current} className="hidden w-72 shrink-0 border-l xl:flex" />
      )}
    </div>
  )
}
