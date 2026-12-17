import { expect, waitFor } from "storybook/test"

import { InboxScreen } from "@/screens/inbox"
import preview from "../../.storybook/preview"
import { messageIn, published, screenParams, seed, Shell, whatsappStates, wholePath } from "./seed"

const meta = preview.meta({ component: InboxScreen, parameters: screenParams("/inbox"), decorators: [(Story) => <Shell><Story /></Shell>] })
const mobile = { viewport: { value: "mobile", isRotated: false } }

export const SamplesBeforeAChannel = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Take over" }))
    await expect(await canvas.findByText("You are answering")).toBeVisible()
  },
})
/** Through the shared test number, before anything is connected. */
export const TestMessage = meta.story({
  beforeEach: () => seed({ testMessage: true }),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Connect WhatsApp" }, { timeout: 5000 })).toBeVisible()
  },
})
export const WaitingForFirstMessage = meta.story({ beforeEach: () => seed(whatsappStates.connected) })
export const FirstMessageArrived = meta.story({ beforeEach: () => seed(messageIn) })
/** The conversation asks for the next step itself. */
export const AsksForAnAgent = meta.story({
  beforeEach: () => seed(messageIn),
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByRole("button", { name: "Create your AI Agent" })).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "I will answer myself" }))
    await expect(await canvas.findByRole("heading", { name: "Who else answers customers?" })).toBeVisible()
    await expect(canvas.getByText("You are answering")).toBeVisible()
  },
})
/** Back from publishing: the agent answers the waiting customer, then the last step follows in the same place. */
export const AgentAnswersThenInvite = meta.story({
  beforeEach: () => seed(published),
  play: async ({ canvas, canvasElement, userEvent, step }) => {
    const height = () => Math.round(canvasElement.querySelector("[data-slot=path-card]")!.getBoundingClientRect().height)
    await expect(await canvas.findByRole("heading", { name: "Support Agent is replying" })).toBeVisible()
    const start = height()
    await step("The answer arrives", async () => {
      await canvas.findByRole("heading", { name: "Who helps when Support Agent needs a person?" }, { timeout: 5000 })
      await expect(canvas.getAllByText(/We are open Monday to Saturday/)[0]).toBeVisible()
      await expect(height()).toBe(start)
    })
    await step("A teammate is invited", async () => {
      await userEvent.type(canvas.getByLabelText("Work email"), "dana@tideandclay.co")
      await userEvent.click(canvas.getByRole("button", { name: "Send invite" }))
      await expect(await canvas.findByRole("heading", { name: "You are all set" })).toBeVisible()
      await expect(height()).toBe(start)
    })
    await userEvent.click(canvas.getByRole("button", { name: "Go to Home" }))
    await waitFor(() => expect(canvas.queryByRole("link", { name: /Get started/ })).toBeNull())
  },
})
export const PathFinished = meta.story({ beforeEach: () => seed(wholePath) })
export const GuideClosed = meta.story({ beforeEach: () => seed({ ...wholePath, guideClosed: true }) })
export const Mobile = meta.story({ beforeEach: () => seed(), globals: mobile })
export const MobileFirstMessage = meta.story({ beforeEach: () => seed(messageIn), globals: mobile })
