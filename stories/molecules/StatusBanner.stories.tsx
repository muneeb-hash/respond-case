import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { StatusBanner } from "@/components/status-banner"

const meta = {
  component: StatusBanner,
  tags: ["autodocs"],
  args: { variant: "info", title: "Heads up", children: "Short explanation in plain words." },
  parameters: {
    docs: { description: { component: "Four variants, four different icons: info, pending (spinner), success, error. Error uses role=alert; the others use role=status." } },
  },
  decorators: [(Story) => <div className="max-w-xl"><Story /></div>],
} satisfies Meta<typeof StatusBanner>
export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {}
export const Pending: Story = {
  args: { variant: "pending", title: "Meta is reviewing your template", children: "We will email you when there is an answer. You can keep working.", actionLabel: "Check status" },
}
export const Success: Story = { args: { variant: "success", title: "WhatsApp is connected", children: "Send a message to your number and it will appear in the Inbox." } }
export const ErrorState: Story = { name: "Error", args: { variant: "error", title: "We could not reach Meta", children: "Their service is not responding. Your progress is saved." } }
export const WithAction: Story = { args: { variant: "info", title: "Welcome back", children: "We saved your place.", actionLabel: "Continue" } }
export const Dismissible: Story = { args: { onDismiss: () => {} } }
export const TitleOnly: Story = { args: { children: undefined, variant: "success", title: "Saved" } }
export const All: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <StatusBanner variant="info" title="Info">Neutral guidance.</StatusBanner>
      <StatusBanner variant="pending" title="Pending">Something is in progress elsewhere.</StatusBanner>
      <StatusBanner variant="success" title="Success">It worked.</StatusBanner>
      <StatusBanner variant="error" title="Error">Here is why.</StatusBanner>
    </div>
  ),
}
