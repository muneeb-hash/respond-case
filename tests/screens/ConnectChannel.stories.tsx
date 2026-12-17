import { expect, screen, waitFor } from "storybook/test"

import { ChannelSetupScreen } from "@/screens/improved-step/channel-setup"
import preview from "../../.storybook/preview"
import { screenParams, seed, Shell, whatsappStates } from "./seed"

const meta = preview.meta({
  component: ChannelSetupScreen,
  args: { channel: "whatsapp" },
  parameters: screenParams("/channels/whatsapp"),
  decorators: [(Story) => <Shell><Story /></Shell>],
})

export const FirstStep = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("radio", { name: /WhatsApp Business app/ }))
    await expect(document.querySelector("[data-slot=status-line]")).not.toBeInTheDocument()
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }))
    await userEvent.click(await canvas.findByRole("button", { name: "Save and continue" }))
    await expect(await canvas.findByText("Enter your number and confirm it in the app")).toBeVisible()
    await expect(await canvas.findByRole("button", { name: "Continue in Meta" })).toBeVisible()
  },
})
export const Details = meta.story({
  beforeEach: () => seed({ numberKind: "new", channel: "whatsapp", steps: { whatsapp: { number: "done", details: "in-progress" } }, lastStep: { whatsapp: "details" } }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Change number" }))
    await expect(await canvas.findByRole("radio", { name: /Not on WhatsApp yet/ })).toBeChecked()
  },
})
export const ConnectedWithTestNumber = meta.story({
  beforeEach: () => seed({ ...whatsappStates.connected, numberKind: "none", address: { whatsapp: "+1 555 010 0199" } }),
  play: async ({ canvas }) => {
    await expect(await canvas.findByText(/Meta's test number/)).toBeVisible()
  },
})
export const ConnectWithMeta = meta.story({ beforeEach: () => seed(whatsappStates.atMeta) })
export const ClosedMetaEarly = meta.story({
  beforeEach: () => seed(whatsappStates.closedEarly),
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("You left here")).toBeVisible()
    await expect(document.querySelector("[data-slot=status-line]")).not.toBeInTheDocument()
  },
})
export const Connected = meta.story({ beforeEach: () => seed(whatsappStates.connected) })
export const MessageArrived = meta.story({ beforeEach: () => seed({ ...whatsappStates.connected, firstMessage: true }) })
/** Saved before setup asked about the number: it starts again instead of getting stuck. */
export const SavedByAnOlderVersion = meta.story({
  beforeEach: () => seed({ channel: "whatsapp", steps: { whatsapp: { "meta-account": "done", "add-number": "in-progress" } } }),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("heading", { name: "Choose your number" })).toBeVisible()
  },
})

/** The panel must not move or change size from the first step to the last, an early exit included. */
export const NothingMoves = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent, step }) => {
    const slow = { timeout: 3000 }
    await canvas.findByRole("heading", { name: "Choose your number" })
    const box = () => {
      const { top, height } = document.querySelector("[data-slot=setup-panel]")!.getBoundingClientRect()
      const scroller = document.querySelector("[data-slot=sidebar-inset] .overflow-y-auto")!
      return { top: Math.round(top + scroller.scrollTop), height: Math.round(height) }
    }
    const meta = async (choice: string) => {
      await userEvent.click(await canvas.findByRole("button", { name: "Continue in Meta" }))
      await userEvent.click(await screen.findByRole("button", { name: choice }))
      await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
    }
    const start = box()
    await step("No answer, then each answer", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Continue" }))
      await expect(box()).toEqual(start)
      for (const name of [/Personal WhatsApp/, /I have no number/, /Not on WhatsApp yet/, /WhatsApp Business app/]) {
        await userEvent.click(canvas.getByRole("radio", { name }))
        await expect(box()).toEqual(start)
      }
      await userEvent.click(canvas.getByRole("button", { name: "Continue" }))
      await canvas.findByRole("heading", { name: "Check your details" })
      await expect(box()).toEqual(start)
    })
    await step("Name missing, then filled", async () => {
      await userEvent.clear(canvas.getByLabelText("Business name"))
      await userEvent.click(canvas.getByRole("button", { name: "Save and continue" }))
      await expect(canvas.getByText("Add your business name.")).toBeVisible()
      await expect(box()).toEqual(start)
      await userEvent.type(canvas.getByLabelText("Business name"), "Tide & Clay")
      await userEvent.click(canvas.getByRole("button", { name: "Save and continue" }))
      await canvas.findByRole("heading", { name: "Connect with Meta" })
      await expect(box()).toEqual(start)
    })
    await step("Meta's window closed early", async () => {
      await meta("Close it at screen 3")
      await expect(await canvas.findByText("You left here")).toBeVisible()
      await expect(box()).toEqual(start)
    })
    await step("Finished in Meta", async () => {
      await meta("Finish all 4")
      await expect(box()).toEqual(start)
      await canvas.findByRole("heading", { name: "Send your first message" }, slow)
      await expect(box()).toEqual(start)
    })
    await step("The message arrives", async () => {
      await userEvent.click(await canvas.findByRole("button", { name: "Prototype: send it" }, { timeout: 8000 }))
      await expect(await canvas.findByText(/Your message arrived/)).toBeVisible()
      await expect(box()).toEqual(start)
    })
  },
})
export const NothingMovesOnSmallLaptop = NothingMoves.extend({ globals: { viewport: { value: "laptop", isRotated: false } } })
export const NothingMovesOnTablet = NothingMoves.extend({ globals: { viewport: { value: "tablet", isRotated: false } } })
export const NothingMovesOnPhone = NothingMoves.extend({ globals: { viewport: { value: "mobile", isRotated: false } } })
export const Telegram = meta.story({ args: { channel: "telegram" }, beforeEach: () => seed() })
export const TelegramConnected = meta.story({
  args: { channel: "telegram" },
  beforeEach: () => seed({ channel: "telegram", steps: { telegram: { "create-bot": "done", "paste-token": "done", "send-test": "done" } }, address: { telegram: "@your_first_bot" }, connected: ["telegram"] }),
})
export const Mobile = meta.story({ beforeEach: () => seed(whatsappStates.atMeta), globals: { viewport: { value: "mobile", isRotated: false } } })
