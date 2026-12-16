import { expect, screen, waitFor } from "storybook/test"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: SheetContent, tags: ["autodocs"] })

export const Closed = meta.story({
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open contact</SheetTrigger>
      <SheetContent><SheetHeader><SheetTitle>Sofia Reyes</SheetTitle><SheetDescription>Manila, Philippines</SheetDescription></SheetHeader></SheetContent>
    </Sheet>
  ),
})
export const Open = meta.story({
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open contact</SheetTrigger>
      <SheetContent><SheetHeader><SheetTitle>Sofia Reyes</SheetTitle><SheetDescription>Manila, Philippines</SheetDescription></SheetHeader></SheetContent>
    </Sheet>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open contact" }))
    const dialog = await screen.findByRole("dialog", { name: "Sofia Reyes" })
    await waitFor(() => expect(dialog).toBeVisible())
  },
})
