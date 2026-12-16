import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: TooltipContent, tags: ["autodocs"] })

export const Open = meta.story({
  render: () => (
    <TooltipProvider>
      <Tooltip defaultOpen><TooltipTrigger render={<Button variant="outline" />}>Take over</TooltipTrigger><TooltipContent>The AI Agent stops replying</TooltipContent></Tooltip>
    </TooltipProvider>
  ),
})
