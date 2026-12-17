import { expect, fn } from "storybook/test"

import { TemplatePicker } from "@/components/template-picker"
import { agentTemplates } from "@/lib/agent"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: TemplatePicker,
  args: { templates: agentTemplates, suggested: "sales", onPick: fn() },
  parameters: { docs: { description: { component: "Ways to start an AI Agent. Each template shows how it talks, and the one that fits the sign-up answers comes first." } } },
})

export const WithSuggestion = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getAllByRole("button")[0]).toHaveAccessibleName("Use Sales Agent")
    await userEvent.click(canvas.getByRole("button", { name: "Use Receptionist" }))
    await expect(args.onPick).toHaveBeenCalledWith("receptionist")
  },
})
export const NoSuggestion = meta.story({ args: { suggested: undefined } })
export const FromScratch = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Start from scratch/ }))
    await expect(args.onPick).toHaveBeenCalledWith("scratch")
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
