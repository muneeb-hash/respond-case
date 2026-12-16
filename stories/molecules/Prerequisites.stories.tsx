import { expect, fn } from "storybook/test"

import { Prerequisites } from "@/components/prerequisites"
import { channels } from "@/lib/channels"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: Prerequisites,
  tags: ["autodocs"],
  args: { items: channels.whatsapp.prerequisites, onStart: fn() },
  parameters: { docs: { description: { component: "What a person needs before the first step. Plain information with nothing to tick, so the steps at the top stay the only progress on the screen." } } },
  decorators: [(Story) => <div className="max-w-xl"><Story /></div>],
})

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Start setup" }))
    await expect(args.onStart).toHaveBeenCalled()
  },
})
export const SingleItem = meta.story({ args: { items: channels.telegram.prerequisites } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
