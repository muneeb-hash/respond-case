import { ArrowRightIcon, PlusIcon } from "lucide-react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Artwork } from "@/components/artwork"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

const meta = {
  component: Button,
  tags: ["autodocs"],
  args: { children: "Continue" },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
}
export const OnArtwork: Story = {
  render: () => (
    <div className="relative flex gap-3 overflow-hidden rounded-panel p-10">
      <Artwork tone="horizon" scrim="left" />
      <Button variant="inverse" className="relative">Connect a channel</Button>
      <Button variant="inverse-ghost" className="relative">Try the AI Agent first</Button>
    </div>
  ),
}
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add"><PlusIcon /></Button>
    </div>
  ),
}
export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button><PlusIcon data-icon="inline-start" />Add channel</Button>
      <Button variant="outline">Next<ArrowRightIcon data-icon="inline-end" /></Button>
    </div>
  ),
}
export const Disabled: Story = { args: { disabled: true } }
export const Loading: Story = {
  render: () => (
    <Button disabled><Spinner data-icon="inline-start" />Saving</Button>
  ),
}
