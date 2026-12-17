import { expect } from "storybook/test"

import { ChannelOutlineScreen } from "@/screens/improved-step/channel-outline"
import { ChannelPicker } from "@/screens/improved-step/channel-picker"
import preview from "../../.storybook/preview"
import { screenParams, seed, Shell, whatsappStates } from "./seed"

const meta = preview.meta({ component: ChannelPicker, parameters: screenParams("/channels/connect"), decorators: [(Story) => <Shell><Story /></Shell>] })

export const FirstVisit = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Back to Get started" })).toHaveAttribute("href", "/get-started")
  },
})
/** Once the guide is over, the page above this one is Home. */
export const AfterTheGuide = meta.story({
  beforeEach: () => seed({ ...whatsappStates.connected, guideClosed: true }),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Back to Home" })).toHaveAttribute("href", "/home")
  },
})
export const SetupStarted = meta.story({ beforeEach: () => seed({ ...whatsappStates.atMeta }) })
export const Connected = meta.story({ beforeEach: () => seed({ ...whatsappStates.connected }) })
export const Searched = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(await canvas.findByRole("searchbox", { name: "Search channels" }), "tiktok")
    await expect(canvas.getByRole("button", { name: "Connect TikTok" })).toBeVisible()
    await expect(canvas.queryByRole("button", { name: "Connect Viber" })).not.toBeInTheDocument()
  },
})
export const NoMatch = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(await canvas.findByRole("searchbox", { name: "Search channels" }), "Signal")
    await expect(canvas.getByRole("button", { name: "Show all channels" })).toBeVisible()
  },
})
export const ChannelNotBuilt = meta.story({
  render: () => <ChannelOutlineScreen channel="instagram" />,
  beforeEach: () => seed(),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Back to Channels" })).toHaveAttribute("href", "/channels/connect")
  },
})
export const Mobile = meta.story({ beforeEach: () => seed(), globals: { viewport: { value: "mobile", isRotated: false } } })
