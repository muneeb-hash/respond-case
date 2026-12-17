import { expect, fn } from "storybook/test"

import { ConversationList } from "@/components/conversation-list"
import { sampleConversations } from "@/lib/inbox-data"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: ConversationList,
  args: { conversations: sampleConversations, selectedId: "sofia", you: "Dana Cole", onSelect: fn() },
  parameters: { docs: { description: { component: "Who wrote, where from, who answers and how long they have waited. Search and filters are part of it. Samples are labelled once, above the first of them." } } },
  decorators: [(Story) => <div className="flex h-[44rem] w-80 overflow-hidden rounded-surface bg-card ring-1 ring-border *:flex-1"><Story /></div>],
})

export const WithSamples = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Marcus Bell/ }))
    await expect(args.onSelect).toHaveBeenCalledWith("marcus")
  },
})
export const RealCustomers = meta.story({ args: { conversations: sampleConversations.map((c) => ({ ...c, sample: false })) } })
export const YoursFilter = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /^Yours/ }))
    await expect(canvas.queryByText("Sofia Reyes")).toBeNull()
    await expect(canvas.getByText("Marcus Bell")).toBeVisible()
  },
})
export const UnassignedFilter = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /^Unassigned/ }))
    await expect(canvas.getByText("Noor El-Sayed")).toBeVisible()
    await expect(canvas.queryByText("Marcus Bell")).toBeNull()
  },
})
export const RealThenSamples = meta.story({
  args: {
    conversations: sampleConversations.map((c, i) => ({ ...c, sample: i > 1 })),
    sampleAction: <a href="#connect" className="font-medium text-status-info-foreground hover:underline">Connect a channel</a>,
  },
})
export const NoSearchResults = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText("Search conversations"), "Zed")
    await expect(canvas.getByText(/Nobody called/)).toBeVisible()
  },
})
export const AllCaughtUp = meta.story({ args: { conversations: [] } })
export const Loading = meta.story({ args: { loading: true, conversations: [] } })
