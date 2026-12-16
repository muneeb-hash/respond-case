import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { ProgressBar } from "@/components/progress-bar"

const meta = {
  component: ProgressBar,
  tags: ["autodocs"],
  args: { value: 40, label: "Setup progress" },
  decorators: [(Story) => <div className="max-w-md"><Story /></div>],
} satisfies Meta<typeof ProgressBar>
export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = { args: { value: 0 } }
export const Partial: Story = {}
export const AlmostThere: Story = { args: { value: 90 } }
export const Complete: Story = { args: { value: 100 } }
export const Large: Story = { args: { size: "lg", value: 60 } }
export const CompleteWithoutColourChange: Story = { args: { value: 100, completeAtMax: false } }
