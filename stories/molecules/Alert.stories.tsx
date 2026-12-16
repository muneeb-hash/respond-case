import { InfoIcon, TriangleAlertIcon } from "lucide-react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const meta = {
  component: Alert,
  tags: ["autodocs"],
  decorators: [(Story) => <div className="max-w-md"><Story /></div>],
} satisfies Meta<typeof Alert>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Alert><InfoIcon /><AlertTitle>Heads up</AlertTitle><AlertDescription>You can change this later.</AlertDescription></Alert>
  ),
}
export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive"><TriangleAlertIcon /><AlertTitle>Could not save</AlertTitle><AlertDescription>Check your connection and try again.</AlertDescription></Alert>
  ),
}
export const TitleOnly: Story = { render: () => <Alert><AlertTitle>Saved</AlertTitle></Alert> }
