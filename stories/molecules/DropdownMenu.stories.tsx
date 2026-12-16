import { PencilIcon, TrashIcon } from "lucide-react"
import { expect, screen, waitFor } from "storybook/test"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: DropdownMenuContent, tags: ["autodocs"] })

const example = (
  <DropdownMenu>
    <DropdownMenuTrigger render={<Button variant="outline" />}>Options</DropdownMenuTrigger>
    <DropdownMenuContent className="min-w-56">
      <DropdownMenuGroup>
        <DropdownMenuLabel>Channel</DropdownMenuLabel>
        <DropdownMenuItem><PencilIcon />Rename</DropdownMenuItem>
        <DropdownMenuItem disabled>Move</DropdownMenuItem>
        <DropdownMenuItem variant="destructive"><TrashIcon />Disconnect</DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuCheckboxItem defaultChecked>Notify me</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup defaultValue="light" aria-label="Theme">
        <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
)

export const Closed = meta.story({ render: () => example })
export const Open = meta.story({
  render: () => example,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Options" }))
    const item = await screen.findByRole("menuitem", { name: "Rename" })
    await waitFor(() => expect(item).toBeVisible())
    await expect(screen.getByRole("menuitemradio", { name: "Light" })).toBeChecked()
  },
})
