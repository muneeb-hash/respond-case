import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const meta = { component: Tabs, tags: ["autodocs"] } satisfies Meta<typeof Tabs>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="a" className="max-w-md">
      <TabsList>
        <TabsTrigger value="a">Steps</TabsTrigger>
        <TabsTrigger value="b">Requirements</TabsTrigger>
        <TabsTrigger value="c" disabled>Advanced</TabsTrigger>
      </TabsList>
      <TabsContent value="a" className="text-sm">Follow the steps in order.</TabsContent>
      <TabsContent value="b" className="text-sm">Have your details ready.</TabsContent>
    </Tabs>
  ),
}
