import { expect } from "storybook/test"

import { ProgressRing } from "@/components/progress-ring"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: ProgressRing,
  tags: ["autodocs"],
  args: { value: 40, label: "Setup progress" },
  parameters: { docs: { description: { component: "Progress in the space of an icon, as in the Get started link. It fills clockwise and becomes a tick at 100, so the end does not rely on colour." } } },
})

export const Empty = meta.story({ args: { value: 0 } })
export const Partial = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar", { name: "Setup progress" })).toHaveAttribute("aria-valuenow", "40")
  },
})
export const AlmostThere = meta.story({ args: { value: 90 } })
export const Complete = meta.story({ args: { value: 100 } })
export const EveryQuarter = meta.story({
  render: () => <div className="flex gap-4">{[0, 25, 50, 75, 100].map((v) => <ProgressRing key={v} value={v} label={`${v} percent`} className="size-8" />)}</div>,
})
