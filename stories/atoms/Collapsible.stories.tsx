import { expect } from "storybook/test"

import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Collapsible, tags: ["autodocs"] })

export const Opens = meta.story({
  render: () => (
    <Collapsible className="flex max-w-sm flex-col items-start gap-3">
      <CollapsibleTrigger render={<Button variant="outline" />}>Why does Meta check this?</CollapsibleTrigger>
      <CollapsibleContent className="text-sm text-muted-foreground">So customers can trust that a business is who it says it is.</CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"))
    await expect(await canvas.findByText(/trust that a business/)).toBeVisible()
  },
})
