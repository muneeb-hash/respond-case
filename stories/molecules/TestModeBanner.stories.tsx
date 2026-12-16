import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { TestModeBanner } from "@/components/test-mode-banner"

const meta = {
  component: TestModeBanner,
  tags: ["autodocs"],
  args: { onAction: () => {} },
  parameters: { docs: { description: { component: "Points people at the AI Agent Test chat, which works with no channel connected, so waiting on a channel never means doing nothing." } } },
  decorators: [(Story) => <div className="max-w-2xl"><Story /></div>],
} satisfies Meta<typeof TestModeBanner>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Tried: Story = { args: { tried: true, actionLabel: "Reopen test chat" } }
export const CustomCopy: Story = { args: { title: "Waiting on Meta? Try the agent meanwhile", description: "Test chat does not need your number." } }
export const Mobile: Story = { globals: { viewport: { value: "mobile", isRotated: false } } }
