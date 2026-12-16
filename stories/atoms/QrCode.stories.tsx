import { QrCode } from "@/components/qr-code"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: QrCode,
  tags: ["autodocs"],
  args: { value: "Sample code", label: "Sample code", className: "w-40" },
  parameters: { docs: { description: { component: "A scannable code. Dark on white in both themes, so cameras can read it." } } },
})

export const Default = meta.story()
export const LongValue = meta.story({ args: { value: "Sample code from the respond.io prototype. The real one opens the chat." } })
