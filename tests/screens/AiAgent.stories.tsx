import { getRouter } from "@storybook/nextjs-vite/navigation.mock"
import { expect, waitFor } from "storybook/test"

import { AgentScreen } from "@/screens/agent"
import preview from "../../.storybook/preview"
import { draft, messageIn, published, screenParams, seed, Shell } from "./seed"

const meta = preview.meta({ component: AgentScreen, parameters: screenParams("/agent"), decorators: [(Story) => <Shell><Story /></Shell>] })
const mobile = { viewport: { value: "mobile", isRotated: false } }

export const PickATemplate = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Use Support Agent" }))
    await expect(await canvas.findByRole("heading", { name: "Support Agent", level: 1 })).toBeVisible()
    await userEvent.type(canvas.getByLabelText("Name"), " Mia")
    await userEvent.click(canvas.getByRole("button", { name: "Back to Templates" }))
    await expect(await canvas.findByRole("heading", { name: "Create your AI Agent" })).toBeVisible()
    // Looking at the templates again does not throw the work away.
    await userEvent.click(canvas.getByRole("button", { name: "Use Support Agent" }))
    await expect(await canvas.findByLabelText("Name")).toHaveValue("Support Agent Mia")
  },
})
/** Nothing is filled in, so it says what is missing before it can be published. */
export const FromScratch = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: /Start from scratch/ }))
    await expect(await canvas.findByText("Give it a name to publish")).toBeVisible()
    await userEvent.type(canvas.getByLabelText("Name"), "Mia")
    await expect(canvas.getByText("Tell it what to do to publish")).toBeVisible()
    await userEvent.click(canvas.getByRole("tab", { name: "What it does" }))
    await userEvent.type(await canvas.findByLabelText("Instructions"), "Answer questions about orders.")
    await expect(canvas.getByRole("button", { name: "Publish" })).toBeEnabled()
  },
})
export const AnswersFromSettings = meta.story({
  beforeEach: () => seed(draft),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Concise" }))
    await userEvent.click(canvas.getByRole("button", { name: "Are you open on Sunday?" }))
    await expect(await canvas.findByText("We are open Monday to Saturday, 9:00 to 18:00.", undefined, { timeout: 4000 })).toBeVisible()
  },
})
/** Publishing puts it to work at once and returns to the customer who is waiting. */
export const Publish = meta.story({
  beforeEach: () => seed({ ...messageIn, ...draft }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Publish" }))
    await expect(await canvas.findByText("Live", { selector: "[data-slot=badge]" })).toBeVisible()
    await waitFor(() => expect(getRouter().push).toHaveBeenCalledWith("/inbox"))
  },
})
export const Published = meta.story({
  beforeEach: () => seed(published),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Back to Get started" })).toHaveAttribute("href", "/get-started")
  },
})
export const MobileTemplates = meta.story({ beforeEach: () => seed(), globals: mobile })
export const Mobile = meta.story({ beforeEach: () => seed(draft), globals: mobile })
