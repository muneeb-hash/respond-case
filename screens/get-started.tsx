"use client"

import { useRouter } from "next/navigation"

import { ChatPeek } from "@/components/chat-peek"
import { FirstRunPrompt, type FirstRunPromptProps } from "@/components/first-run-prompt"
import { ProgressRing } from "@/components/progress-ring"
import { getStepProgress, StepList } from "@/components/step-list"
import { agentReply } from "@/lib/agent"
import { useAgentChat } from "@/lib/agent-chat"
import { channels } from "@/lib/channels"
import { channelProgress, deriveGuide, guideSections, startedChannel } from "@/lib/guide"
import { reasons } from "@/lib/onboarding"
import { useSetup } from "@/lib/setup-store"

const question = "Hi, are you open on Saturday?"

/**
 * The setup guide. The banner holds the one thing to do next, WhatsApp first.
 * The groups below show everything, and every action in them is quieter than the banner's.
 */
export function GetStartedScreen() {
  const router = useRouter()
  const { state } = useSetup()
  const { setOpen } = useAgentChat()
  const steps = deriveGuide(state)
  const progress = getStepProgress(steps)
  const complete = progress.percent === 100
  const first = state.account?.name.split(" ")[0] ?? "there"
  const agent = state.agent.name || "your AI Agent"
  const live = state.connected[0]
  const started = live ? undefined : startedChannel(state)
  const channelHref = started ? `/channels/${started}` : "/channels/connect"

  function next(): FirstRunPromptProps {
    if (complete)
      return { title: "Everything is ready", description: `Customers can write to you on ${channels[live].name}.`, primaryLabel: "Go to Home", onPrimary: () => router.push("/home") }
    if (state.firstMessage)
      return { title: `One thing left: meet ${agent}`, description: "Ask a question your customers would ask.", primaryLabel: "Ask a question", onPrimary: () => setOpen(true) }
    if (live)
      return { title: `${channels[live].name} is connected`, description: "Send a message from your own phone and watch it land in the Inbox.", primaryLabel: "Open Inbox", onPrimary: () => router.push("/inbox") }
    if (started) {
      const { done, total } = channelProgress(state, started)
      return { title: `Finish connecting ${channels[started].name}`, description: `${done} of ${total} steps done. Your place is saved.`, primaryLabel: "Continue", onPrimary: () => router.push(channelHref) }
    }
    return {
      title: "First, connect WhatsApp",
      // The first reason they gave for chatting with customers.
      description: (reasons.find((r) => state.profile.reasons.includes(r.id)) ?? reasons[reasons.length - 1]).home,
      primaryLabel: "Connect WhatsApp",
      onPrimary: () => router.push("/channels/whatsapp"),
      secondaryLabel: "Other channels",
      onSecondary: () => router.push("/channels/connect"),
    }
  }

  function act(id: string) {
    if (id === "channel") router.push(live ? "/channels/connect" : channelHref)
    if (id === "test-chat") {
      if (state.testChatTried) router.push("/test-chat")
      else setOpen(true)
    }
    if (id === "first-message") router.push("/inbox")
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 p-page pb-24 md:p-page-md md:pb-24">
      <header className="flex flex-col items-center gap-3 pt-2 pb-2 text-center">
        <p className="flex items-center gap-2 rounded-pill border bg-card py-1.5 pr-3.5 pl-2 text-sm text-muted-foreground tabular-nums shadow-raised">
          <ProgressRing value={progress.percent} className="size-4.5" />
          {progress.done} of {progress.total} done
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {complete ? `You are all set, ${first}` : `Let's get started, ${first}`}
        </h1>
      </header>
      <FirstRunPrompt {...next()}>
        <ChatPeek channel={live ?? started ?? "whatsapp"} question={question} answer={agentReply(question, { ...state.agent, tone: "concise" })} />
      </FirstRunPrompt>
      {guideSections.map((g) => (
        <StepList
          key={g.title}
          title={g.title}
          description={g.description}
          icon={g.icon}
          steps={steps.filter((s) => g.steps.includes(s.id))}
          primaryId={null}
          onAction={act}
        />
      ))}
    </div>
  )
}
