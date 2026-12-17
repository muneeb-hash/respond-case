import { expect, screen, waitFor } from "storybook/test"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: DialogContent, tags: ["autodocs"] })

export const Closed = meta.story({
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>About the review</DialogTrigger>
      <DialogContent><DialogHeader><DialogTitle>Chat link</DialogTitle><DialogDescription>Anyone with this link can message you.</DialogDescription></DialogHeader></DialogContent>
    </Dialog>
  ),
})
export const Open = meta.story({
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>About the review</DialogTrigger>
      <DialogContent><DialogHeader><DialogTitle>Chat link</DialogTitle><DialogDescription>Anyone with this link can message you.</DialogDescription></DialogHeader></DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "About the review" }))
    const dialog = await screen.findByRole("dialog", { name: "Chat link" })
    await waitFor(() => expect(dialog).toBeVisible())
  },
})
