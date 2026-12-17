import { expect, fn } from "storybook/test"

import { BackLink } from "@/components/back-link"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: BackLink,
  tags: ["autodocs"],
  args: { label: "Channels", href: "/channels/connect" },
  parameters: { docs: { description: { component: "The quiet way back, above the title of every page that sits below another one. It names the place it goes to." } } },
  decorators: [(Story) => <div className="pl-2.5"><Story /></div>],
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Back to Channels" })).toHaveAttribute("href", "/channels/connect")
  },
})
/** Goes back within a page, such as from an agent to its templates. */
export const WithinAPage = meta.story({
  args: { label: "Templates", href: undefined, onClick: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Back to Templates" }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
/** In a narrow bar only the arrow shows. Screen readers still hear where it goes. */
export const CompactMobile = meta.story({
  args: { compact: true },
  globals: { viewport: { value: "mobile", isRotated: false } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Back to Channels" })).toBeVisible()
  },
})
