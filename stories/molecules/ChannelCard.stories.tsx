import { expect, fn } from "storybook/test"

import { ChannelCard } from "@/components/channel-card"
import { catalog } from "@/lib/channel-catalog"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: ChannelCard,
  tags: ["autodocs"],
  args: { channel: "telegram", name: "Telegram", description: "Chat through a Telegram bot. No business documents.", onSelect: fn() },
  parameters: { docs: { description: { component: "One channel in the list: logo, name, what it does and one button. Every card has the same shape, so any number of channels lines up." } } },
  decorators: [(Story) => <div className="max-w-72"><Story /></div>],
})

export const Available = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Connect Telegram" }))
    await expect(args.onSelect).toHaveBeenCalled()
  },
})
export const WithBadge = meta.story({ args: { badge: "Quickest" } })
export const InProgress = meta.story({ args: { progress: { done: 1, total: 3 } } })
export const Connected = meta.story({ args: { connected: true, address: "@your_first_bot" } })
export const LongText = meta.story({ args: { name: "WhatsApp Business Platform", description: "Reply from your business number, under your business name, to everyone who already texts you.", channel: "whatsapp", progress: { done: 2, total: 3 } } })
export const EveryChannel = meta.story({
  render: () => (
    <div className="grid gap-4 sm:w-[60rem] sm:grid-cols-3">
      {catalog.map((c) => <ChannelCard key={c.id} channel={c.id} name={c.name} description={c.description} />)}
    </div>
  ),
})
