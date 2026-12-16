import { expect, fn, screen, waitFor } from "storybook/test"

import { MetaWindow } from "@/components/meta-window"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: MetaWindow,
  tags: ["autodocs"],
  args: { open: true, screens: ["Log in with Facebook", "Choose your business", "Add your number and its code", "Allow respond.io to connect"], onFinish: fn(), onStop: fn() },
  parameters: { docs: { description: { component: "Prototype only. It stands in for Meta's own window, says so, and lets a reviewer choose how it ends." } } },
})

export const Open = meta.story({
  play: async ({ userEvent, args }) => {
    const finish = await screen.findByRole("button", { name: "Finish all 4" })
    await waitFor(() => expect(finish).toBeVisible())
    await userEvent.click(finish)
    await expect(args.onFinish).toHaveBeenCalled()
  },
})
export const ClosedEarly = meta.story({
  play: async ({ userEvent, args }) => {
    await userEvent.click(await screen.findByRole("button", { name: "Close it at screen 3" }))
    await expect(args.onStop).toHaveBeenCalledWith(2)
  },
})
