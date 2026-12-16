import { expect, screen, waitFor } from "storybook/test"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: PopoverContent, tags: ["autodocs"] })

export const Closed = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Details</PopoverTrigger>
      <PopoverContent><PopoverHeader><PopoverTitle>Chat link</PopoverTitle><PopoverDescription>Anyone with this link can message you.</PopoverDescription></PopoverHeader></PopoverContent>
    </Popover>
  ),
})
export const Open = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Details</PopoverTrigger>
      <PopoverContent><PopoverHeader><PopoverTitle>Chat link</PopoverTitle><PopoverDescription>Anyone with this link can message you.</PopoverDescription></PopoverHeader></PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Details" }))
    const title = await screen.findByText("Chat link")
    await waitFor(() => expect(title).toBeVisible())
  },
})
