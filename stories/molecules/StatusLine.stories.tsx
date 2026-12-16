import { expect, fn } from "storybook/test"

import { StatusLine } from "@/components/status-line"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: StatusLine,
  tags: ["autodocs"],
  args: { message: "Saved as you go. Leave any time." },
  parameters: { docs: { description: { component: "The one line where a panel reports its state. It is always present and always the same height, so success, waiting and errors swap words and colour without moving the page." } } },
  decorators: [(Story) => <div className="max-w-2xl overflow-hidden rounded-panel ring-1 ring-border"><Story /></div>],
})

export const Neutral = meta.story()
export const Pending = meta.story({
  args: { tone: "pending", message: "Meta is reviewing your template.", actionLabel: "Check now", onAction: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Check now" }))
    await expect(args.onAction).toHaveBeenCalled()
  },
})
export const Checking = meta.story({ args: { tone: "pending", message: "Asking Meta for an update.", actionLabel: "Check now", busy: true } })
export const Success = meta.story({ args: { tone: "success", message: "Meta approved your business." } })
export const ErrorState = meta.story({ name: "Error", args: { tone: "error", message: "We could not reach Meta. Your place is saved.", actionLabel: "Try again", onAction: fn() } })
export const LongMessage = meta.story({ args: { tone: "pending", message: "Meta is reviewing your template. You can keep working, and we will email you as soon as there is an answer either way.", actionLabel: "Check now", onAction: fn() } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
