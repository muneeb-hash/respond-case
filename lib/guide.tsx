import { MessagesSquareIcon, SettingsIcon, type LucideIcon } from "lucide-react"

import { ChannelIcon, type Brand } from "@/components/brand-icons"
import { AgentAvatar } from "@/components/person-avatar"
import type { Step } from "@/components/step-list"
import { catalog } from "@/lib/channel-catalog"
import { channels, type ChannelId } from "@/lib/channels"
import type { SetupState } from "@/lib/setup-store"

/** The channel someone has begun but not finished, if any. */
export function startedChannel(s: SetupState): ChannelId | undefined {
  const open = (Object.keys(s.steps) as ChannelId[]).filter(
    (c) => Object.keys(s.steps[c] ?? {}).length > 0 && !s.connected.includes(c)
  )
  return open.find((c) => c === s.channel) ?? open[0]
}

/** How far a channel's own setup is. */
export function channelProgress(s: SetupState, c: ChannelId) {
  const { steps } = channels[c]
  return { done: steps.filter((x) => s.steps[c]?.[x.id] === "done").length, total: steps.length }
}

function ChannelStack({ brands }: { brands: Brand[] }) {
  return (
    <span className="flex -space-x-1">
      {brands.map((b) => (
        <ChannelIcon key={b} brand={b} size="sm" className="ring-2 ring-card" />
      ))}
    </span>
  )
}

export type GuideStepId = "account" | "channel" | "test-chat" | "first-message"

/**
 * The guide is derived from real events only.
 * There is no "Got it" step: nothing here can be ticked by reading.
 */
export function deriveGuide(s: SetupState): (Step & { id: GuideStepId })[] {
  const connected = s.connected.length > 0
  const started = connected ? undefined : startedChannel(s)
  const progress = started && channelProgress(s, started)

  return [
    {
      id: "account",
      title: "Create your account",
      result: s.account?.company || s.account?.email,
      status: s.account ? "done" : "in-progress",
    },
    {
      id: "channel",
      title: "Connect a channel",
      description: progress
        ? `${channels[started!].name}: ${progress.done} of ${progress.total} steps done`
        : `WhatsApp, Telegram and ${catalog.length - 2} more`,
      result: s.connected.map((c) => channels[c].name).join(", "),
      status: connected ? "done" : "in-progress",
      progress: progress ? progress.done / progress.total : 0,
      visual: <ChannelStack brands={connected ? s.connected : started ? [started] : ["whatsapp", "telegram", "instagram"]} />,
      actionLabel: started ? "Continue" : "Choose",
      doneActionLabel: "Manage",
    },
    {
      id: "test-chat",
      title: "Ask your AI Agent a question",
      description: "Works before a channel is connected",
      result: `${s.agent.name || "Your AI Agent"} answered`,
      status: s.testChatTried ? "done" : "in-progress",
      visual: <AgentAvatar size="sm" />,
      actionLabel: "Open chat",
      doneActionLabel: "Edit agent",
    },
    {
      id: "first-message",
      title: "Receive your first message",
      description: connected ? "Write to your channel from your own phone" : "Opens once a channel is connected",
      result: "It is in your Inbox",
      status: s.firstMessage ? "done" : connected ? "in-progress" : "not-started",
      actionLabel: "Open Inbox",
      doneActionLabel: "Open Inbox",
    },
  ]
}

/** How the steps are grouped on the Get started page. */
export const guideSections: { title: string; description: string; icon: LucideIcon; steps: GuideStepId[] }[] = [
  { title: "Account setup", description: "Tell us who you are and where your customers write to you.", icon: SettingsIcon, steps: ["account", "channel"] },
  { title: "First conversation", description: "See an answer come in before your customers do.", icon: MessagesSquareIcon, steps: ["test-chat", "first-message"] },
]
