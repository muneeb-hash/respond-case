import { expect, screen, waitFor } from "storybook/test"

import { GetStartedScreen } from "@/screens/get-started"
import preview from "../../.storybook/preview"
import { demoProfile, finishGuide, screenParams, seed, Shell, whatsappStates } from "./seed"

const meta = preview.meta({ component: GetStartedScreen, parameters: screenParams("/get-started"), decorators: [(Story) => <Shell><Story /></Shell>] })

export const FirstVisit = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Connect WhatsApp" })).toBeVisible()
    await expect(canvas.getByRole("link", { name: /Get started 1\/4/ })).toHaveAttribute("href", "/get-started")
  },
})
export const BookingBusiness = meta.story({
  beforeEach: () => seed({ profile: { ...demoProfile, industry: "health", reasons: ["appointments"] } }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Open chat" }))
    const starter = await screen.findByRole("button", { name: "Can I book an appointment?" })
    await waitFor(() => expect(starter).toBeVisible())
  },
})
export const SetupStarted = meta.story({ beforeEach: () => seed(whatsappStates.atMeta) })
export const ChannelConnected = meta.story({ beforeEach: () => seed(whatsappStates.connected) })
export const OnlyTheAgentLeft = meta.story({ beforeEach: () => seed({ ...whatsappStates.connected, firstMessage: true }) })
/** The last step: the ring fills, stays a moment, then "Get started" leaves the menu and Home opens. */
export const Finishing = meta.story({
  beforeEach: () => seed({ ...whatsappStates.connected, firstMessage: true }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Ask a question" }))
    await finishGuide(userEvent)
    await expect(await canvas.findByRole("heading", { name: "You are all set, Maya" })).toBeVisible()
    await expect(canvas.getByRole("link", { name: /Get started 4\/4/ })).toBeVisible()
    await waitFor(() => expect(canvas.queryByRole("link", { name: /Get started/ })).toBeNull(), { timeout: 5000 })
  },
})
export const Mobile = meta.story({ beforeEach: () => seed(), globals: { viewport: { value: "mobile", isRotated: false } } })
