import { ChannelIcon } from "@/components/brand-icons"
import type { Step } from "@/components/step-list"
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

export type SetupStepId = "connect" | "first-message" | "agent" | "teammate"

/** What the business's own agent is called before and after it has a name. */
export function agentLabel(s: SetupState) {
  return s.agent?.name.trim() || "Your AI Agent"
}

/** The first step that still needs someone. Nothing once the whole path works. */
export function nextStep(s: SetupState): SetupStepId | undefined {
  if (!s.connected.length) return "connect"
  if (!s.firstMessage) return "first-message"
  if (!s.replies) return "agent"
  return s.takeover ? undefined : "teammate"
}

/**
 * Setup is one customer's path: they can write, their message arrives, your AI
 * Agent answers, a teammate takes over. It starts at zero and moves only when
 * something really works. An agent or a teammate without a message has nobody to
 * answer, so that step waits instead of counting.
 */
export function deriveSetup(s: SetupState): (Step & { id: SetupStepId })[] {
  const live = s.connected[0]
  const started = live ? undefined : startedChannel(s)
  const name = channels[live ?? started ?? "whatsapp"].name
  const progress = started && channelProgress(s, started)
  const next = nextStep(s)
  const status = (id: SetupStepId, done: boolean) => (done ? "done" : id === next ? "in-progress" : "not-started")
  return [
    {
      id: "connect",
      title: `Connect ${name}`,
      description: progress ? `${progress.done} of ${progress.total} steps done. Your place is saved.` : "The app your customers already use. We guide you through it, one step at a time.",
      result: s.connected.length > 1 ? s.connected.map((c) => channels[c].name).join(", ") : live && (s.address[live] ?? "Connected"),
      status: status("connect", Boolean(live)),
      progress: progress ? progress.done / progress.total : 0,
      actionLabel: started ? "Continue" : `Connect ${name}`,
      alternative: (
        <>
          <span aria-hidden className="flex gap-1">
            {(["messenger", "instagram", "telegram"] as const).map((brand) => (
              <ChannelIcon key={brand} brand={brand} size="xs" />
            ))}
          </span>
          Use another channel
        </>
      ),
      doneActionLabel: "Add another",
    },
    {
      id: "first-message",
      title: "Receive your first message",
      description: "Write to it from your own phone and watch it arrive.",
      result: "It is in your Inbox",
      status: status("first-message", s.firstMessage),
      actionLabel: "Open Inbox",
    },
    {
      id: "agent",
      title: "Create your AI Agent",
      description: s.agent ? "Your draft is saved. Finish it and publish." : "It answers your customers first, day and night. Start from a template or build your own.",
      result: `${agentLabel(s)} answers first`,
      blockedReason: `${agentLabel(s)} is ready and starts with your first message.`,
      status: s.replies === "agent" && !s.firstMessage ? "blocked" : s.replies === "team" ? "skipped" : status("agent", s.replies === "agent"),
      actionLabel: s.agent ? "Continue" : "Create your AI Agent",
      alternative: "Skip for now",
      doneActionLabel: "Edit",
    },
    {
      id: "teammate",
      title: "Invite a teammate",
      description: s.replies === "agent" ? `${agentLabel(s)} calls them when a customer needs a person. They see the whole chat.` : "They join the same Inbox and see every chat from the start.",
      result: `Invited ${s.takeover}`,
      blockedReason: `${s.takeover} is invited. This counts once your first message is in.`,
      status: s.takeover === "you" ? "skipped" : s.takeover && !s.firstMessage ? "blocked" : status("teammate", Boolean(s.takeover)),
      actionLabel: "Invite",
    },
  ]
}

/** What works now that the guide is done, in one sentence. */
export function finishedLine(s: SetupState): string {
  const alone = !s.takeover || s.takeover === "you"
  if (s.replies === "agent") return `Customers write, ${agentLabel(s)} answers, and ${alone ? "you take" : "your team takes"} over when needed.`
  return alone ? "Customers write, and you answer from one Inbox." : "Customers write, and your team answers from one Inbox."
}
