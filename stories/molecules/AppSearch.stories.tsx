import { HomeIcon, InboxIcon } from "lucide-react"
import { expect, fn, screen, waitFor } from "storybook/test"

import { AppSearch } from "@/components/app-search"
import { ChannelIcon } from "@/components/brand-icons"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: AppSearch,
  tags: ["autodocs"],
  args: {
    onSelect: fn(),
    groups: [
      { label: "Pages", items: [{ id: "/home", label: "Home", icon: <HomeIcon /> }, { id: "/inbox", label: "Inbox", icon: <InboxIcon />, keywords: ["messages"] }] },
      { label: "Channels", items: [{ id: "/channels/whatsapp", label: "WhatsApp", icon: <ChannelIcon brand="whatsapp" size="xs" />, detail: "Live" }, { id: "/channels/telegram", label: "Telegram", icon: <ChannelIcon brand="telegram" size="xs" /> }] },
    ],
  },
  parameters: { docs: { description: { component: "Jumps to any page or channel. Opens from the field, or with ⌘K or Ctrl K." } } },
  decorators: [(Story) => <div className="max-w-lg"><Story /></div>],
})

export const Closed = meta.story()
export const Open = meta.story({
  play: async ({ userEvent }) => {
    await userEvent.keyboard("{Meta>}k{/Meta}")
    const option = await screen.findByRole("option", { name: "Inbox" })
    await waitFor(() => expect(option).toBeVisible())
    await waitFor(() => expect(screen.getByPlaceholderText("Find a page or a channel")).toHaveFocus())
  },
})
export const Searching = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Search" }))
    await userEvent.type(await screen.findByPlaceholderText("Find a page or a channel"), "messages")
    await userEvent.keyboard("{Enter}")
    await expect(args.onSelect).toHaveBeenCalledWith("/inbox")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  },
})
export const NothingFound = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Search" }))
    await userEvent.type(await screen.findByPlaceholderText("Find a page or a channel"), "zzz")
    const empty = await screen.findByText(/Nothing matches that/)
    await waitFor(() => expect(empty).toBeVisible())
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
