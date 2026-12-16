import { expect } from "storybook/test"

import { AgentScreen } from "@/screens/agent"
import preview from "../../.storybook/preview"
import { screenParams, seed, Shell } from "./seed"

const meta = preview.meta({ component: AgentScreen, parameters: screenParams("/test-chat"), decorators: [(Story) => <Shell><Story /></Shell>] })

export const Empty = meta.story({ beforeEach: () => seed() })
export const AnswersFromSettings = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Concise" }))
    await userEvent.click(canvas.getByRole("button", { name: "Are you open on Sunday?" }))
    await expect(await canvas.findByText("We are open Monday to Saturday, 9:00 to 18:00.", undefined, { timeout: 4000 })).toBeVisible()
  },
})
export const Mobile = meta.story({ beforeEach: () => seed(), globals: { viewport: { value: "mobile", isRotated: false } } })
