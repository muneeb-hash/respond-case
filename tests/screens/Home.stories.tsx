import { expect, screen } from "storybook/test"

import { HomeScreen } from "@/screens/home"
import preview from "../../.storybook/preview"
import { messageIn, screenParams, seed, Shell, whatsappStates, wholePath } from "./seed"

const meta = preview.meta({ component: HomeScreen, parameters: screenParams("/home"), decorators: [(Story) => <Shell><Story /></Shell>] })
const done = { ...wholePath, guideClosed: true }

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
/** Whoever skipped the agent and the invite finds both here. */
export const SkippedBoth = meta.story({
  beforeEach: () => seed({ ...messageIn, replies: "team", takeover: "you", guideClosed: true }),
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByRole("button", { name: "Create your AI Agent" })).toHaveAttribute("href", "/agent")
    await userEvent.click(canvas.getByRole("button", { name: "Invite a teammate" }))
    await userEvent.type(await screen.findByLabelText("Work email"), "dana@tideandclay.co")
    await userEvent.click(screen.getByRole("button", { name: "Send invite" }))
    await expect(await canvas.findByText("Invited")).toBeInTheDocument()
  },
})
export const Mobile = meta.story({ beforeEach: () => seed(done), globals: { viewport: { value: "mobile", isRotated: false } } })
