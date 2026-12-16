import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const meta = { component: Checkbox, tags: ["autodocs"] } satisfies Meta<typeof Checkbox>
export default meta
type Story = StoryObj<typeof meta>

const row = (props: React.ComponentProps<typeof Checkbox>, label: string, id: string) => (
  <div className="flex items-center gap-2">
    <Checkbox id={id} {...props} />
    <Label htmlFor={id}>{label}</Label>
  </div>
)

export const Unchecked: Story = { render: () => row({}, "Business address", "u") }
export const Checked: Story = { render: () => row({ defaultChecked: true }, "Business address", "c") }
export const Disabled: Story = { render: () => row({ disabled: true }, "Business address", "d") }
export const DisabledChecked: Story = { render: () => row({ disabled: true, defaultChecked: true }, "Business address", "dc") }
export const Invalid: Story = { render: () => row({ "aria-invalid": true }, "Accept the terms", "i") }
