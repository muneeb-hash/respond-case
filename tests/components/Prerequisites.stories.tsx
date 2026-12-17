import { expect } from "storybook/test"

import { Prerequisites } from "@/components/prerequisites"
import { channels } from "@/lib/channels"
import { numberAnswer } from "@/lib/whatsapp-number"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: Prerequisites,
  args: { items: channels.whatsapp.prerequisites },
  parameters: { docs: { description: { component: "What a person needs for the step beside it. Plain information with nothing to tick, so the steps at the top stay the only progress on the screen." } } },
  decorators: [(Story) => <div className="max-w-60"><Story /></div>],
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Have ready" })).toBeVisible()
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2)
  },
})
export const SingleItem = meta.story({ args: { items: channels.telegram.prerequisites } })
export const WithoutHints = meta.story({ args: { items: numberAnswer("new")!.ready.map((label) => ({ id: label, label })) } })
