import { expect, fn } from "storybook/test"

import { BusinessDetailsForm } from "@/components/step-forms"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: BusinessDetailsForm,
  args: { company: "Tide & Clay", website: "www.tideandclay.co", legalName: "", officialAddress: "", onSubmit: fn(), onBack: fn() },
  parameters: { docs: { description: { component: "Everything Meta asks about the business, before its window opens. Sign-up's answers are already in." } } },
  decorators: [(Story) => <div className="flex min-h-96 max-w-2xl flex-col"><Story /></div>],
})

export const FilledFromSignUp = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText("Legal company name"), "Tide and Clay Sdn Bhd")
    await userEvent.click(canvas.getByRole("button", { name: "Save and continue" }))
    await expect(args.onSubmit).toHaveBeenCalledWith({ company: "Tide & Clay", website: "www.tideandclay.co", legalName: "Tide and Clay Sdn Bhd", officialAddress: "" })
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
export const ChangesNumber = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change number" }))
    await expect(args.onBack).toHaveBeenCalled()
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
