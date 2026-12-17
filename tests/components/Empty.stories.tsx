import { InboxIcon } from "lucide-react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

const meta = { component: Empty, tags: ["autodocs"] } satisfies Meta<typeof Empty>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Empty className="max-w-md rounded-surface border">
      <EmptyHeader>
        <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
        <EmptyTitle>No conversations yet</EmptyTitle>
        <EmptyDescription>Your Inbox fills up after your first channel is connected.</EmptyDescription>
      </EmptyHeader>
      <Button>Connect a channel</Button>
    </Empty>
  ),
}
export const WithoutAction: Story = {
  render: () => (
    <Empty className="max-w-md rounded-surface border">
      <EmptyHeader>
        <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
        <EmptyTitle>All caught up</EmptyTitle>
        <EmptyDescription>New messages appear here on their own.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}
