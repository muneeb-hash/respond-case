import { expect } from "storybook/test"

import { HomeScreen } from "@/screens/home"
import preview from "../../.storybook/preview"
import { screenParams, seed, Shell, whatsappStates } from "./seed"

const meta = preview.meta({ component: HomeScreen, parameters: screenParams("/home"), decorators: [(Story) => <Shell><Story /></Shell>] })
const done = { ...whatsappStates.connected, testChatTried: true, firstMessage: true }

export const AfterSetup = meta.story({
  beforeEach: () => seed(done),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("heading", { name: "Hello, Maya" })).toBeVisible()
    await expect(canvas.queryByRole("link", { name: /Get started/ })).toBeNull()
    await expect(canvas.queryByRole("button", { name: /Continue setup/ })).toBeNull()
  },
})
export const BeforeAChannel = meta.story({ beforeEach: () => seed() })
export const SetupStarted = meta.story({ beforeEach: () => seed(whatsappStates.atMeta) })
export const Mobile = meta.story({ beforeEach: () => seed(done), globals: { viewport: { value: "mobile", isRotated: false } } })
