"use client"

import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"

import { ChannelPhone } from "@/components/channel-phone"
import { ChatThread, MessageComposer } from "@/components/chat-thread"
import { ContactPanel } from "@/components/contact-panel"
import { ConversationList } from "@/components/conversation-list"
import { InviteForm, PathCard } from "@/components/path-card"
import { ErrorWithRetry } from "@/components/error-with-retry"
import { ChannelIcon } from "@/components/brand-icons"
import { StatusBanner } from "@/components/status-banner"
import { Button } from "@/components/ui/button"
import { useIsMobile } from "@/hooks/use-mobile"
import { agentReply, exampleAgent } from "@/lib/agent"
import { channels } from "@/lib/channels"
import { finishedLine, nextStep } from "@/lib/guide"
import { firstConversation, sampleConversations, type Assignee, type InboxMessage } from "@/lib/inbox-data"
import { useSetup } from "@/lib/setup-store"
import { cn } from "@/lib/utils"

/**
 * The Inbox before, during and after the first message.
 * Once it is in, the conversation itself asks for the next step: an agent to
 * answer it, then a teammate to take over. Built only from the system's components.
 */
export function InboxScreen({ chatId }: { chatId?: string }) {
  const router = useRouter()
  const { state, ready, receiveFirstMessage, answerWithoutAgent, agentAnswers, chooseTakeover, closeGuide } = useSetup()
  const isMobile = useIsMobile()
  const live = state.connected[0]
  const waiting = Boolean(live) && !state.firstMessage
  /** The first chat: a real one, or the one sent through the test number before connecting. */
  const test = !live && state.testMessage
  const firstChat = test || (Boolean(live) && state.firstMessage)
  const replies = test ? "agent" : state.replies
  /** Who answers with AI: the agent they published, or an example of one. */
  const agent = (replies === "agent" && !test && state.agent) || exampleAgent
  const agentName = agent.name
  const [selectedId, setSelectedId] = useState(chatId ?? (firstChat ? "first" : "sofia"))
  /** Phones show one pane at a time. */
  const [openOnPhone, setOpenOnPhone] = useState(Boolean(chatId) || firstChat)
  const [assignees, setAssignees] = useState<Record<string, Assignee>>({})
  const [sent, setSent] = useState<Record<string, InboxMessage[]>>({})
  const [read, setRead] = useState<string[]>(chatId ? [chatId] : [])
  const [testAnswered, setTestAnswered] = useState(false)
  const replied = test ? testAnswered : state.agentAnswered
  const [waitedLong, setWaitedLong] = useState(false)
  const [checking, setChecking] = useState(false)

  // After a while with no message, help instead of leaving people guessing.
  useEffect(() => {
    if (!waiting) return
    const t = window.setTimeout(() => setWaitedLong(true), 15000)
    return () => window.clearTimeout(t)
  }, [waiting])

  // Once the agent is published, it answers while you watch.
  useEffect(() => {
    if (!firstChat || replies !== "agent" || replied) return
    const t = window.setTimeout(() => (test ? setTestAnswered(true) : agentAnswers()), 2200)
    return () => window.clearTimeout(t)
  }, [firstChat, replies, replied, test, agentAnswers])

  const conversations = useMemo(() => {
    const base =
      firstChat
        ? [
            firstConversation({
              name: state.account?.name ?? "You",
              channel: live ?? "whatsapp",
              contact: test ? "Test number" : "Your phone",
              reply: agentReply("Are you open on Saturday?", agent),
              replied,
              replies,
              sortedBy: !test && agent.skills.sort ? agent.name : undefined,
              takeover: test ? null : state.takeover,
              test,
            }),
            ...sampleConversations,
          ]
        : sampleConversations
    return base.map((c) => ({
      ...c,
      assignee: assignees[c.id] ?? c.assignee,
      waiting: sent[c.id] || assignees[c.id] === "agent" ? false : c.waiting,
      unread: read.includes(c.id) ? 0 : c.unread,
      messages: [...c.messages, ...(sent[c.id] ?? [])],
    }))
  }, [live, firstChat, test, replies, state.account, agent, state.takeover, replied, assignees, read, sent])

  if (!ready) return null

  const current =
    conversations.find((c) => c.id === (state.firstMessage && selectedId === "sofia" && !read.includes("sofia") ? "first" : selectedId)) ??
    conversations[0]
  const typing = current.id === "first" && replies === "agent" && !replied
  const you = state.account?.name ?? "You"
  const yours = current.assignee === "you"
  const teammate = current.assignee === "agent" || yours ? undefined : current.assignee

  function assign(id: string, next: Assignee) {
    setAssignees((h) => ({ ...h, [id]: next }))
  }

  /** The next question about this chat. It stays the same size, so the thread above does not jump. */
  function pathCard() {
    if (current.id !== "first" || state.guideClosed) return null
    if (typing) return <PathCard id="replying" title={`${agentName} is replying`} description={test ? "Your AI Agent can answer first, day and night." : "It now answers every new chat first. You can step in at any time."} />
    if (test)
      return (
        <PathCard id="test" title="This is how every customer arrives" description="That was our test number. Connect your own, and real customers land here too.">
          <Button onClick={() => router.push("/channels/whatsapp")}>Connect WhatsApp</Button>
          <Button variant="ghost" onClick={() => router.push("/channels/connect")}>See all channels</Button>
        </PathCard>
      )
    const next = nextStep(state)
    if (next === "agent")
      return (
        <PathCard id="agent" title="Someone is waiting. Who answers?" description="Create an AI Agent to answer every new chat first. It asks you when it is unsure.">
          <Button onClick={() => router.push("/agent")}>{state.agent ? "Finish your AI Agent" : "Create your AI Agent"}</Button>
          <Button variant="ghost" onClick={answerWithoutAgent}>I will answer myself</Button>
        </PathCard>
      )
    if (next === "teammate")
      return (
        <PathCard
          id="teammate"
          title={replies === "agent" ? `Who helps when ${agentName} needs a person?` : "Who else answers customers?"}
          description="Invite a teammate. They see the whole chat, so the customer never has to repeat anything."
        >
          <InviteForm onInvite={chooseTakeover} onSkip={() => chooseTakeover("you")} />
        </PathCard>
      )
    return (
      <PathCard id="done" title="You are all set" description={finishedLine(state)}>
        <Button
          onClick={() => {
            closeGuide()
            router.push("/home")
          }}
        >
          Go to Home
        </Button>
      </PathCard>
    )
  }
  const card = pathCard()

  const list = (
    <ConversationList
      conversations={conversations}
      // Phones show the list on its own, so nothing in it is open.
      selectedId={(waiting && !openOnPhone) || isMobile ? undefined : current.id}
      onSelect={(id) => {
        setSelectedId(id)
        setRead((r) => [...r, id])
        setOpenOnPhone(true)
      }}
      you={you}
      sampleAction={
        !live && (
          <Link href="/channels/connect" className="inline-flex min-h-(--target-min) items-center font-medium text-status-info-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-6">
            Connect a channel
          </Link>
        )
      }
      className="min-h-0 flex-1"
    />
  )

  return (
    <div className="flex h-full min-h-0">
      <div className={cn("min-h-0 w-full flex-col border-r md:flex md:w-80 md:shrink-0", openOnPhone ? "hidden" : "flex")}>
        {waiting && (
          <StatusBanner variant="pending" title={`Listening on ${channels[live].name}`} className="m-3 mb-0 md:hidden">
            Message {state.address[live] ?? "your channel"} from your own phone. It appears here on its own.
          </StatusBanner>
        )}
        {list}
      </div>

      {waiting && !openOnPhone ? (
        <section className="hidden min-w-0 flex-1 overflow-y-auto bg-muted md:block" aria-labelledby="waiting-title">
          <div className="flex min-h-full flex-col items-center justify-center gap-10 p-8 xl:flex-row xl:gap-16">
            <ChannelPhone
              channel={live}
              businessName={state.account?.company ?? "Your business"}
              address={state.address[live]}
              messages={[{ id: "1", from: "customer", text: "Hi, are you open on Saturday?" }]}
              className="shrink-0"
            />
            <div className="flex w-full max-w-sm flex-col gap-5">
              <div className="flex flex-col gap-2">
                <h2 id="waiting-title" className="text-xl font-semibold tracking-tight">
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
          <div className="flex h-12 shrink-0 items-center gap-3 border-b px-4 max-sm:h-14">
            <Button variant="ghost" size="icon" aria-label="Back to conversations" className="-mx-2 md:hidden" onClick={() => setOpenOnPhone(false)}>
              <ArrowLeftIcon />
            </Button>
            <ChannelIcon brand={current.channel} size="xs" />
            <div className="flex min-w-0 flex-1 items-baseline gap-2 max-sm:flex-col max-sm:gap-0">
              <h2 className="max-w-full truncate text-base font-semibold">{current.name}</h2>
              <p className="shrink-0 text-sm text-muted-foreground">
                {yours ? "You are answering" : current.assignee ? `${teammate ?? agentName} is answering` : "Nobody is answering yet"}
              </p>
            </div>
            {/* A real chat can only go to an agent that exists. */}
            {(!yours || current.sample || replies === "agent") && (
              <Button variant="outline" onClick={() => assign(current.id, yours ? "agent" : "you")}>
                {yours ? `Hand to ${agentName}` : "Take over"}
              </Button>
            )}
          </div>
          <ChatThread
            key={current.id}
            messages={current.messages}
            name={current.name}
            agentName={agentName}
            teammate={teammate ?? you}
            mine={!teammate}
            typing={typing}
          />
          {card && <div className="px-4 pb-3 md:px-6">{card}</div>}
          <MessageComposer
            key={`${current.id}-composer`}
            className="p-4 pt-0 md:px-6 md:pb-4"
            placeholder={`Reply to ${current.name.split(" ")[0]}`}
            note={current.sample ? "Sample chat. Nothing is sent." : "Enter to send"}
            onSend={(text) => {
              assign(current.id, "you")
              setSent((s) => ({
                ...s,
                [current.id]: [...(s[current.id] ?? []), { id: crypto.randomUUID(), from: "teammate", text, time: "Now" }],
              }))
            }}
          />
        </section>
      )}
      {!(waiting && !openOnPhone) && (
        <ContactPanel conversation={current} agentName={agentName} you={you} className="hidden w-72 shrink-0 border-l xl:flex" />
      )}
    </div>
  )
}
