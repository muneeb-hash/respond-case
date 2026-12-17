import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { expect } from "storybook/test"

import { ErrorWithRetry } from "@/components/error-with-retry"

const meta = {
  component: ErrorWithRetry,
  args: {
    title: "That code did not work",
    cause: "The code expired after 10 minutes, so it can no longer be used.",
    nextStep: "We will send a new code to the same number.",
    onRetry: () => {},
  },
  parameters: {
    docs: { description: { component: "Always states the cause and always offers a retry. Replaces the red toast with no cause and no way back." } },
  },
  decorators: [(Story) => <div className="max-w-xl"><Story /></div>],
} satisfies Meta<typeof ErrorWithRetry>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Retrying: Story = { args: { retrying: true } }
export const WithSecondaryAction: Story = { args: { secondaryLabel: "Use a different number", onSecondary: () => {} } }
/** Nobody can leave or press twice while it tries again. */
export const RetryingWithSecondaryAction: Story = {
  args: { retrying: true, secondaryLabel: "Use a different number", onSecondary: () => {} },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: /Retrying/ })).toBeDisabled()
    await expect(canvas.getByRole("button", { name: "Use a different number" })).toBeDisabled()
  },
}
export const NoNextStep: Story = { args: { nextStep: undefined } }
export const CustomRetryLabel: Story = { args: { retryLabel: "Send a new code" } }
export const Mobile: Story = {
  args: { secondaryLabel: "Use a different number", onSecondary: () => {} },
  globals: { viewport: { value: "mobile", isRotated: false } },
}
