import { expect, fn, screen, waitFor } from "storybook/test"

import { TryItDialog } from "@/components/try-it-dialog"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: TryItDialog,
  args: { open: true, onOpenChange: fn(), qrValue: "Sample code", onArrive: fn() },
  parameters: { docs: { story: { inline: false, height: "420px" }, description: { component: "The result before the work. Someone writes to a shared test number and watches it land in their own Inbox, with nothing connected." } } },
})

export const Open = meta.story({
  play: async ({ userEvent, args }) => {
    const send = await screen.findByRole("button", { name: /pretend I sent it/ })
    await waitFor(() => expect(send).toBeVisible())
    await userEvent.click(send)
    await expect(args.onArrive).toHaveBeenCalled()
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
