import { expect, fn } from "storybook/test"

import { BotTokenForm } from "@/components/step-forms"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: BotTokenForm,
  tags: ["autodocs"],
  args: { onSubmit: fn() },
  parameters: { docs: { description: { component: "Says which part of a pasted token is wrong, not just that it is wrong." } } },
})

export const Empty = meta.story()
export const PartialToken = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText("Bot token"), "7203345187")
    await userEvent.click(canvas.getByRole("button", { name: "Connect bot" }))
    await expect(canvas.getByText(/only part of the token/)).toBeVisible()
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
})
export const SampleToken = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Use a sample token" }))
    await userEvent.click(canvas.getByRole("button", { name: "Connect bot" }))
    await expect(args.onSubmit).toHaveBeenCalled()
  },
})
export const Connecting = meta.story({ args: { busy: true } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
