import type { Step, StepStatus } from "@/components/step-list"
import { StepOverview } from "@/components/step-overview"
import preview from "../../.storybook/preview"

const titles = ["Check your details", "Connect with Meta", "Send your first message"]
const steps = (...s: StepStatus[]): Step[] => titles.map((title, i) => ({ id: title, title, status: s[i] ?? "not-started" }))

const meta = preview.meta({
  component: StepOverview,
  tags: ["autodocs"],
  args: { label: "WhatsApp setup steps", steps: steps() },
  parameters: { docs: { description: { component: "Every step in view from the first second, so the length of setup is never a surprise. The current step is fully blue and turns green once it is done. It never moves while someone fills in the step." } } },
})

export const NotStarted = meta.story()
export const FirstStep = meta.story({ args: { steps: steps("in-progress") } })
export const SecondStep = meta.story({ args: { steps: steps("done", "in-progress") } })
export const LastStep = meta.story({ args: { steps: steps("done", "done", "in-progress") } })
export const Waiting = meta.story({ args: { steps: steps("done", "blocked") } })
export const WithSkippedStep = meta.story({ args: { steps: steps("done", "done", "skipped") } })
export const Complete = meta.story({ args: { steps: steps("done", "done", "done") } })
export const Mobile = meta.story({ args: { steps: steps("done", "in-progress") }, globals: { viewport: { value: "mobile", isRotated: false } } })
