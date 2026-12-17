import { expect } from "storybook/test"

import { StepOverview } from "@/components/step-overview"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: StepOverview,
  args: {
    label: "WhatsApp setup steps",
    steps: [
      { id: "details", title: "Check your details", status: "not-started" },
      { id: "meta", title: "Connect with Meta", status: "not-started" },
      { id: "message", title: "Send your first message", status: "not-started" },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          "Every step in view from the first second, so the length of setup is never a surprise. One colour for progress: the current step is half full, and full once it is done. It never moves while someone fills in the step.",
      },
    },
  },
})

export const NotStarted = meta.story({
  args: {
    steps: [
      { id: "details", title: "Check your details", status: "not-started" },
      { id: "meta", title: "Connect with Meta", status: "not-started" },
      { id: "message", title: "Send your first message", status: "not-started" },
    ],
  },
})
export const FirstStep = meta.story({
  args: {
    steps: [
      { id: "details", title: "Check your details", status: "in-progress" },
      { id: "meta", title: "Connect with Meta", status: "not-started" },
      { id: "message", title: "Send your first message", status: "not-started" },
    ],
  },
})
export const SecondStep = meta.story({
  args: {
    steps: [
      { id: "details", title: "Check your details", status: "done" },
      { id: "meta", title: "Connect with Meta", status: "in-progress" },
      { id: "message", title: "Send your first message", status: "not-started" },
    ],
  },
  play: async ({ canvas }) => {
    const [done, current, next] = canvas.getAllByRole("listitem")
    await expect(current).toHaveAttribute("aria-current", "step")
    // Screen readers hear what the bars show.
    await expect(done).toHaveTextContent("Check your details, done")
    await expect(current).toHaveTextContent("Connect with Meta, in progress")
    await expect(next).toHaveTextContent("Send your first message, not started")
  },
})
export const FourSteps = meta.story({
  args: {
    steps: [
      { id: "number", title: "Choose your number", status: "done" },
      { id: "details", title: "Check your details", status: "in-progress" },
      { id: "meta", title: "Connect with Meta", status: "not-started" },
      { id: "message", title: "Send your first message", status: "not-started" },
    ],
  },
})
export const LastStep = meta.story({
  args: {
    steps: [
      { id: "details", title: "Check your details", status: "done" },
      { id: "meta", title: "Connect with Meta", status: "done" },
      { id: "message", title: "Send your first message", status: "in-progress" },
    ],
  },
})
export const Waiting = meta.story({
  args: {
    steps: [
      { id: "details", title: "Check your details", status: "done" },
      { id: "meta", title: "Connect with Meta", status: "blocked" },
      { id: "message", title: "Send your first message", status: "not-started" },
    ],
  },
})
export const WithSkippedStep = meta.story({
  args: {
    steps: [
      { id: "details", title: "Check your details", status: "done" },
      { id: "meta", title: "Connect with Meta", status: "done" },
      { id: "message", title: "Send your first message", status: "skipped" },
    ],
  },
})
export const Complete = meta.story({
  args: {
    steps: [
      { id: "details", title: "Check your details", status: "done" },
      { id: "meta", title: "Connect with Meta", status: "done" },
      { id: "message", title: "Send your first message", status: "done" },
    ],
  },
})
export const Mobile = meta.story({
  args: {
    steps: [
      { id: "details", title: "Check your details", status: "done" },
      { id: "meta", title: "Connect with Meta", status: "in-progress" },
      { id: "message", title: "Send your first message", status: "not-started" },
    ],
  },
  globals: { viewport: { value: "mobile", isRotated: false } },
})
