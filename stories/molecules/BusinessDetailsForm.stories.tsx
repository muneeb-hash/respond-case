import { expect, fn } from "storybook/test"

import { BusinessDetailsForm } from "@/components/step-forms"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: BusinessDetailsForm,
  tags: ["autodocs"],
  args: { company: "Tide & Clay", website: "www.tideandclay.co", next: "Next you need a Facebook login that manages your business, and a phone number that can receive a code.", onSubmit: fn() },
  parameters: { docs: { description: { component: "The first WhatsApp step. It shows what sign-up already asked, so Meta's window can open with it filled in." } } },
  decorators: [(Story) => <div className="flex min-h-80 max-w-2xl flex-col"><Story /></div>],
})

export const FilledFromSignUp = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save and continue" }))
    await expect(args.onSubmit).toHaveBeenCalledWith({ company: "Tide & Clay", website: "www.tideandclay.co" })
  },
})
export const NameMissing = meta.story({
  args: { company: "", website: "" },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save and continue" }))
    await expect(canvas.getByText("Add your business name.")).toBeVisible()
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
