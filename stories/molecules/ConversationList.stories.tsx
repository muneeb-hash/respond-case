import { expect, fn } from "storybook/test"

import { ConversationList } from "@/components/conversation-list"
import { sampleConversations } from "@/lib/inbox-data"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: ConversationList,
  tags: ["autodocs"],
  args: { conversations: sampleConversations, selectedId: "sofia", onSelect: fn() },
  parameters: { docs: { description: { component: "Who wrote, where from, and whether a person is needed. Search and filters are part of it." } } },
  decorators: [(Story) => <div className="flex h-[36rem] w-80 rounded-panel bg-card ring-1 ring-border *:flex-1"><Story /></div>],
})

export const WithSamples = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Marcus Bell/ }))
    await expect(args.onSelect).toHaveBeenCalledWith("marcus")
  },
})
export const RealCustomers = meta.story({ args: { conversations: sampleConversations.map((c) => ({ ...c, sample: false })) } })
export const NeedsYouFilter = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Needs you" }))
    await expect(canvas.queryByText("Sofia Reyes")).toBeNull()
    await expect(canvas.getByText("Marcus Bell")).toBeVisible()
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
