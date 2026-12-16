import { expect, fn, screen } from "storybook/test"

import { DemoControls } from "@/components/demo-controls"
import preview from "../../.storybook/preview"

const arrive = fn()
const meta = preview.meta({
  component: DemoControls,
  tags: ["autodocs"],
  args: {
    controls: [
      { label: "First customer message arrives", onClick: arrive },
      { label: "Start over from sign-up", onClick: fn() },
      { label: "Not available yet", onClick: fn(), disabled: true },
    ],
  },
  parameters: { docs: { description: { component: "For reviewers only. Triggers things that happen outside the product. Lives in the top bar so it never sits inside the product's own screens." } } },
})

export const Closed = meta.story()
export const Open = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Prototype" }))
    const item = await screen.findByRole("button", { name: "First customer message arrives" })
    await expect(screen.getByRole("button", { name: "Not available yet" })).toBeDisabled()
    await userEvent.click(item)
    await expect(arrive).toHaveBeenCalled()
  },
})
