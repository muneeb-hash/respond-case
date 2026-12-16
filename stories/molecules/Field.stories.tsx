import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const meta = {
  component: Field,
  tags: ["autodocs"],
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof Field>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Field>
      <FieldLabel htmlFor="a">Company name</FieldLabel>
      <Input id="a" placeholder="Acme Co" />
      <FieldDescription>You can change this later.</FieldDescription>
    </Field>
  ),
}
export const Filled: Story = {
  render: () => (
    <Field>
      <FieldLabel htmlFor="b">Company name</FieldLabel>
      <Input id="b" defaultValue="Acme Co" />
    </Field>
  ),
}
export const Invalid: Story = {
  render: () => (
    <Field data-invalid>
      <FieldLabel htmlFor="c">Work email</FieldLabel>
      <Input id="c" defaultValue="jamie@" aria-invalid />
      <FieldError>Enter an email like name@company.com</FieldError>
    </Field>
  ),
}
export const Disabled: Story = {
  render: () => (
    <Field data-disabled>
      <FieldLabel htmlFor="d">Company name</FieldLabel>
      <Input id="d" defaultValue="Acme Co" disabled />
    </Field>
  ),
}
export const Group: Story = {
  render: () => (
    <FieldGroup>
      <Field><FieldLabel htmlFor="e">Your name</FieldLabel><Input id="e" /></Field>
      <Field><FieldLabel htmlFor="f">Work email</FieldLabel><Input id="f" type="email" /></Field>
    </FieldGroup>
  ),
}
