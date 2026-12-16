import { Textarea } from "@/components/ui/textarea"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Textarea, tags: ["autodocs"], decorators: [(Story) => <div className="flex max-w-sm flex-col gap-4"><Story /></div>] })

export const States = meta.story({
  render: () => (
    <>
      <Textarea aria-label="Empty" placeholder="Write a note" />
      <Textarea aria-label="Filled" defaultValue="Prefers morning deliveries." />
      <Textarea aria-label="Invalid" aria-invalid defaultValue="Too long" />
      <Textarea aria-label="Disabled" disabled placeholder="Disabled" />
    </>
  ),
})
