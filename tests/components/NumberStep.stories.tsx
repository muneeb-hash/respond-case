import { expect, fn } from "storybook/test"

import { NumberStep } from "@/components/number-step"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: NumberStep,
  args: { onContinue: fn(), onUseTelegram: fn() },
  parameters: { docs: { description: { component: "The first WhatsApp step: one question, four answers. The advice appears once an answer is picked, in space kept for it, and the main button always does what the advice recommends." } } },
  decorators: [(Story) => <div className="flex min-h-96 max-w-2xl flex-col"><Story /></div>],
})

export const NothingPicked = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }))
    await expect(canvas.getByText("Pick the one that fits best.")).toBeVisible()
    await expect(args.onContinue).not.toHaveBeenCalled()
  },
})
export const BusinessApp = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("radio", { name: /WhatsApp Business app/ }))
    await expect(canvas.getByText("Keep your number and your app")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }))
    await expect(args.onContinue).toHaveBeenCalledWith("business-app")
  },
})
/** The main button follows the advice: it moves to a different number instead of going on with this one. */
export const PersonalNumber = meta.story({
  args: { defaultValue: "personal" },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Use a different number" }))
    await expect(canvas.getByRole("radio", { name: /Not on WhatsApp yet/ })).toBeChecked()
    await expect(args.onContinue).not.toHaveBeenCalled()
  },
})
export const PersonalNumberAdvice = meta.story({ args: { defaultValue: "personal" } })
export const NewNumber = meta.story({ args: { defaultValue: "new" } })
export const NoNumber = meta.story({
  args: { defaultValue: "none" },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Connect Telegram instead" }))
    await expect(args.onUseTelegram).toHaveBeenCalled()
    await userEvent.click(canvas.getByRole("button", { name: "Use the test number" }))
    await expect(args.onContinue).toHaveBeenCalledWith("none")
  },
})
export const Mobile = meta.story({ args: { defaultValue: "business-app" }, globals: { viewport: { value: "mobile", isRotated: false } } })
