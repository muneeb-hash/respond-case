import { expect } from "storybook/test"

import { FirstMessageScreen } from "@/screens/second-screen/first-message"
import preview from "../../.storybook/preview"
import { screenParams, seed, Shell, whatsappStates } from "./seed"

const meta = preview.meta({ component: FirstMessageScreen, parameters: screenParams("/inbox"), decorators: [(Story) => <Shell><Story /></Shell>] })

export const SamplesBeforeAChannel = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Take over" }))
    await expect(await canvas.findByText("You are answering")).toBeVisible()
  },
})
export const WaitingForFirstMessage = meta.story({ beforeEach: () => seed(whatsappStates.connected) })
export const FirstMessageArrived = meta.story({ beforeEach: () => seed({ ...whatsappStates.connected, firstMessage: true }) })
export const Mobile = meta.story({ beforeEach: () => seed(), globals: { viewport: { value: "mobile", isRotated: false } } })
