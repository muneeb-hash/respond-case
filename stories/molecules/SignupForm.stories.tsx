import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { expect } from "storybook/test"

import { SignupForm } from "@/components/signup-form"

const meta = {
  component: SignupForm,
  tags: ["autodocs"],
  args: { onSubmit: () => {} },
  parameters: { docs: { description: { component: "Three fields. The business name is asked in the next step. Pressing the button too early goes to the first field that needs something and outlines it." } } },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
} satisfies Meta<typeof SignupForm>
export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}
export const PressedTooEarly: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Create account" }))
    await expect(canvas.getByLabelText("Your name")).toHaveFocus()
    await expect(canvas.getByLabelText("Your name")).toBeInvalid()
  },
}
export const WithGoogle: Story = { args: { onGoogle: () => {} } }
export const MissingPassword: Story = { args: { defaultValues: { name: "Jamie Lee", email: "jamie@acme.co" } } }
export const Ready: Story = {
  args: { defaultValues: { name: "Jamie Lee", email: "jamie@acme.co", password: "correct-horse" } },
}
export const EmailAlreadyUsed: Story = {
  args: {
    emailError: "That email already has an account. Sign in instead.",
    defaultValues: { name: "Jamie Lee", email: "jamie@acme.co", password: "correct-horse" },
  },
}
export const Mobile: Story = { globals: { viewport: { value: "mobile", isRotated: false } } }
