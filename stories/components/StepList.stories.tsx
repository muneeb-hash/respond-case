import { useState } from "react"
import { expect, fn } from "storybook/test"

import { ChannelIcon } from "@/components/brand-icons"
import { InviteForm } from "@/components/path-card"
import { StepList, type Step } from "@/components/step-list"
import { StepPeek } from "@/components/step-peek"
import preview from "../../.storybook/preview"

const base: Step[] = [
  { id: "connect", title: "Connect WhatsApp", description: "The app your customers already use. We guide you through it, one step at a time.", status: "not-started", result: "+60 12 345 6789", actionLabel: "Connect WhatsApp", doneActionLabel: "Add another" },
  { id: "first-message", title: "Receive your first message", description: "Write to it from your own phone and watch it arrive.", status: "not-started", result: "It is in your Inbox", actionLabel: "Open Inbox" },
  { id: "agent", title: "Create your AI Agent", description: "It answers your customers first, day and night.", status: "not-started", result: "Support Agent answers first", actionLabel: "Create your AI Agent", doneActionLabel: "Edit" },
  { id: "teammate", title: "Invite a teammate", description: "They see the whole chat.", status: "not-started", result: "Invited dana@tideandclay.co", actionLabel: "Invite" },
]
const withStatus = (...s: Step["status"][]): Step[] => base.map((b, i) => ({ ...b, status: s[i] ?? "not-started" }))

const meta = preview.meta({
  component: StepList,
  args: { steps: withStatus("done", "in-progress"), onAction: fn() },
  parameters: {
    docs: {
      description: {
        component:
          "Steps as one path from top to bottom. Only the current step is open, with its explanation and the one filled button, or the form itself. Five states: not started, in progress, done, blocked, skipped. Each has its own marker, so state never relies on colour alone.",
      },
    },
  },
  decorators: [(Story) => <div className="max-w-3xl"><Story /></div>],
})

export const InProgress = meta.story({
  args: {
    steps: [
      { id: "connect", title: "Connect WhatsApp", status: "done", result: "+60 12 345 6789", doneActionLabel: "Add another" },
      { id: "message", title: "Receive your first message", status: "in-progress", description: "Write to it from your own phone and watch it arrive.", actionLabel: "Open Inbox" },
      { id: "agent", title: "Create your AI Agent", status: "not-started" },
      { id: "teammate", title: "Invite a teammate", status: "not-started" },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open Inbox" }))
    await expect(args.onAction).toHaveBeenCalledWith("message")
    // A step that is not its turn yet shows its name and nothing to press.
    await expect(canvas.queryByRole("button", { name: "Create your AI Agent" })).toBeNull()
  },
})
/** The quiet choice sits beside the main button, inside the same step. */
export const WithAlternative = meta.story({
  args: {
    steps: [
      {
        id: "connect",
        title: "Connect WhatsApp",
        status: "in-progress",
        description: "We guide you through it, one step at a time.",
        actionLabel: "Connect WhatsApp",
        alternative: (
          <>
            <span aria-hidden className="flex gap-1">
              <ChannelIcon brand="messenger" size="xs" />
              <ChannelIcon brand="telegram" size="xs" />
            </span>
            Use another channel
          </>
        ),
      },
      { id: "message", title: "Receive your first message", status: "not-started" },
      { id: "agent", title: "Create your AI Agent", status: "not-started" },
      { id: "teammate", title: "Invite a teammate", status: "not-started" },
    ],
    onAlternative: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Use another channel" }))
    await expect(args.onAlternative).toHaveBeenCalledWith("connect")
    await expect(args.onAction).not.toHaveBeenCalled()
  },
})
export const NotStarted = meta.story({
  args: {
    steps: [
      { id: "connect", title: "Connect WhatsApp", status: "not-started" },
      { id: "message", title: "Receive your first message", status: "not-started" },
      { id: "agent", title: "Create your AI Agent", status: "not-started" },
      { id: "teammate", title: "Invite a teammate", status: "not-started" },
    ],
  },
})
export const PartlyDone = meta.story({
  args: {
    steps: [
      { id: "connect", title: "Connect WhatsApp", status: "in-progress", progress: 0.5, description: "2 of 4 steps done. Your place is saved.", actionLabel: "Continue" },
      { id: "message", title: "Receive your first message", status: "not-started" },
      { id: "agent", title: "Create your AI Agent", status: "not-started" },
      { id: "teammate", title: "Invite a teammate", status: "not-started" },
    ],
  },
})
export const Done = meta.story({
  args: {
    steps: [
      { id: "connect", title: "Connect WhatsApp", status: "done", result: "+60 12 345 6789" },
      { id: "message", title: "Receive your first message", status: "done", result: "It is in your Inbox" },
      { id: "agent", title: "Create your AI Agent", status: "done", result: "Support Agent answers first", doneActionLabel: "Edit" },
      { id: "teammate", title: "Invite a teammate", status: "done", result: "Invited dana@tideandclay.co" },
    ],
  },
})
export const Blocked = meta.story({
  args: {
    steps: [
      { id: "connect", title: "Connect WhatsApp", status: "done", result: "+60 12 345 6789" },
      { id: "meta", title: "Verify your business", status: "blocked", blockedReason: "Waiting for Meta. We will email you when it opens." },
      { id: "agent", title: "Create your AI Agent", status: "not-started" },
    ],
  },
})
/** A skipped step leaves the count and can still be done later. */
export const Skipped = meta.story({
  args: {
    steps: [
      { id: "connect", title: "Connect WhatsApp", status: "done", result: "+60 12 345 6789" },
      { id: "message", title: "Receive your first message", status: "done", result: "It is in your Inbox" },
      { id: "agent", title: "Create your AI Agent", status: "skipped", actionLabel: "Create your AI Agent" },
      { id: "teammate", title: "Invite a teammate", status: "in-progress", description: "They see the whole chat.", actionLabel: "Invite" },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Create your AI Agent" }))
    await expect(args.onAction).toHaveBeenCalledWith("agent")
  },
})
export const WithPicture = meta.story({
  args: {
    steps: [
      { id: "connect", title: "Connect WhatsApp", status: "in-progress", description: "We guide you through it, one step at a time.", actionLabel: "Connect WhatsApp", visual: <StepPeek moment="connect" /> },
      { id: "message", title: "Receive your first message", status: "not-started" },
      { id: "agent", title: "Create your AI Agent", status: "not-started" },
      { id: "teammate", title: "Invite a teammate", status: "not-started" },
    ],
  },
})
/** A short step happens right here, with no other page to open. */
export const FormInsideStep = meta.story({
  args: {
    steps: [
      { id: "connect", title: "Connect WhatsApp", status: "done", result: "+60 12 345 6789" },
      { id: "message", title: "Receive your first message", status: "done", result: "It is in your Inbox" },
      { id: "agent", title: "Create your AI Agent", status: "done", result: "Support Agent answers first" },
      {
        id: "teammate",
        title: "Invite a teammate",
        status: "in-progress",
        description: "They see the whole chat.",
        content: <InviteForm onInvite={() => {}} onSkip={() => {}} />,
        visual: <StepPeek moment="teammate" />,
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Work email")).toBeVisible()
    await expect(canvas.queryByRole("button", { name: "Invite" })).toBeNull()
  },
})
export const OutsideStepWithManualFallback = meta.story({
  args: {
    steps: [
      {
        id: "meta",
        title: "Connect with Meta",
        status: "in-progress",
        description: "You log in and add your number in their window.",
        external: true,
        externalWith: "Meta",
        estimate: "5 min",
        actionLabel: "Continue in Meta",
      },
    ],
    onMarkComplete: fn(),
    onSkip: fn(),
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })

/** Finishing a step closes it and opens the next one. */
export const Interactive = meta.story({
  render: function Render(args) {
    const [steps, setSteps] = useState<Step[]>(withStatus("in-progress"))
    const complete = (id: string) =>
      setSteps((cur) => {
        const i = cur.findIndex((s) => s.id === id)
        return cur.map((s, j) => (j === i ? { ...s, status: "done" } : j === i + 1 && s.status === "not-started" ? { ...s, status: "in-progress" } : s))
      })
    return <StepList {...args} steps={steps} onAction={complete} />
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Connect WhatsApp" }))
    await expect(canvas.getByRole("button", { name: "Open Inbox" })).toBeVisible()
    await expect(canvas.queryByRole("button", { name: "Connect WhatsApp" })).toBeNull()
  },
})
