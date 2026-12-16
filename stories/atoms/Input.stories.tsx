import { Input } from "@/components/ui/input"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: Input,
  tags: ["autodocs"],
  args: { "aria-label": "Company name", placeholder: "Acme Co" },
  decorators: [(Story) => <div className="max-w-sm"><Story /></div>],
})

export const Default = meta.story()
export const Filled = meta.story({ args: { defaultValue: "Tide & Clay" } })
export const Invalid = meta.story({ args: { defaultValue: "jamie@", "aria-invalid": true } })
export const Disabled = meta.story({ args: { disabled: true } })
