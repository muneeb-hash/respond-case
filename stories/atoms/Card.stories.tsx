import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const meta = {
  component: Card,
  tags: ["autodocs"],
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Card>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Connect a channel</CardTitle>
        <CardDescription>Pick where customers message you.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">Telegram takes about 5 minutes.</CardContent>
      <CardFooter><Button>Get started</Button></CardFooter>
    </Card>
  ),
}
export const HeaderOnly: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Header only</CardTitle>
        <CardDescription>A card with no body.</CardDescription>
      </CardHeader>
    </Card>
  ),
}
export const Loading: Story = {
  render: () => (
    <Card>
      <CardHeader>
        <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-3 w-3/4 animate-pulse rounded bg-muted" />
      </CardHeader>
    </Card>
  ),
}
