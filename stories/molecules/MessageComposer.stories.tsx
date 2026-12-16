import { expect, fn } from "storybook/test"

import { MessageComposer } from "@/components/chat-thread"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: MessageComposer,
  tags: ["autodocs"],
  args: { onSend: fn(), placeholder: "Reply to Sofia" },
  decorators: [(Story) => <div className="max-w-xl"><Story /></div>],
})

export const Empty = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Send" }))
    await expect(args.onSend).not.toHaveBeenCalled()
  },
})
export const EnterSends = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const box = canvas.getByLabelText("Reply to Sofia")
    await userEvent.type(box, "See you Saturday{Enter}")
    await expect(args.onSend).toHaveBeenCalledWith("See you Saturday")
    await expect(box).toHaveValue("")
  },
})
export const SampleNote = meta.story({ args: { note: "Sample chat. Nothing is sent." } })
export const Disabled = meta.story({ args: { disabled: true } })
