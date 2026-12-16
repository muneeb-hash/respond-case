import { MessagesSquareIcon, SettingsIcon } from "lucide-react"
import { useState } from "react"
import { expect, fn } from "storybook/test"

import { ChannelIcon } from "@/components/brand-icons"
import { AgentAvatar } from "@/components/person-avatar"
import { StepList, type Step } from "@/components/step-list"
import preview from "../../.storybook/preview"

const base: Step[] = [
  { id: "account", title: "Create your account", result: "Tide & Clay", status: "not-started" },
  { id: "channel", title: "Connect a channel", description: "WhatsApp, Telegram and 12 more", status: "not-started", visual: <ChannelIcon brand="whatsapp" size="sm" />, result: "WhatsApp", actionLabel: "Choose", doneActionLabel: "Manage" },
  { id: "agent", title: "Ask your AI Agent a question", description: "Works before a channel is connected", status: "not-started", visual: <AgentAvatar size="sm" />, result: "Ava answered", actionLabel: "Open chat", doneActionLabel: "Edit agent" },
]
const withStatus = (...s: Step["status"][]): Step[] => base.map((b, i) => ({ ...b, status: s[i] ?? "not-started" }))
const outside: Step = { id: "meta", title: "Connect with Meta", description: "You log in and add your number in their window.", status: "in-progress", external: true, externalWith: "Meta", estimate: "5 min", actionLabel: "Continue in Meta" }

const meta = preview.meta({
  component: StepList,
  tags: ["autodocs"],
  args: { title: "Account setup", description: "Tell us who you are and where your customers write to you.", icon: SettingsIcon, steps: withStatus("done", "in-progress", "in-progress"), onAction: fn() },
  parameters: {
    docs: {
      description: {
        component:
          "A group of steps: what they are for on the left, one row per step on the right. Five states: not started, in progress, done, blocked, skipped. Each has its own icon, so state never relies on colour alone. In a narrow space the two sides stack.",
      },
    },
  },
})

export const InProgress = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Choose" }))
    await expect(args.onAction).toHaveBeenCalledWith("channel")
  },
})
export const NotStarted = meta.story({ args: { steps: withStatus() } })
export const PartlyDone = meta.story({ args: { steps: withStatus("done", "in-progress").map((s) => (s.id === "channel" ? { ...s, progress: 0.6, description: "WhatsApp: 2 of 3 steps done", actionLabel: "Continue" } : s)) } })
export const Done = meta.story({ args: { steps: withStatus("done", "done", "done") } })
export const Blocked = meta.story({ args: { steps: [{ ...base[0], status: "done" }, { ...outside, status: "blocked", blockedReason: "Waiting for Meta. We will email you when it opens." }] } })
export const Skipped = meta.story({ args: { steps: withStatus("done", "skipped", "in-progress") } })
/** Something else on the page holds the main action, so no button here is filled. */
export const NoFilledButton = meta.story({ args: { primaryId: null, title: "First conversation", icon: MessagesSquareIcon } })
export const OutsideStepWithManualFallback = meta.story({ args: { steps: [outside], onMarkComplete: fn(), onSkip: fn() } })
export const WithoutTitle = meta.story({ args: { title: undefined } })
export const Narrow = meta.story({ decorators: [(Story) => <div className="max-w-md"><Story /></div>] })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })

export const Interactive = meta.story({
  render: function Render(args) {
    const [steps, setSteps] = useState<Step[]>(withStatus("in-progress").map((s) => ({ ...s, actionLabel: s.actionLabel ?? "Create" })))
    const complete = (id: string) =>
      setSteps((cur) => {
        const i = cur.findIndex((s) => s.id === id)
        return cur.map((s, j) => (j === i ? { ...s, status: "done" } : j === i + 1 && s.status === "not-started" ? { ...s, status: "in-progress" } : s))
      })
    return <StepList {...args} steps={steps} onAction={complete} />
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Create" }))
    await expect(canvas.getByText("1 of 3 done")).toBeVisible()
  },
})
