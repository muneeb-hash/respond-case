import { Separator } from "@/components/ui/separator"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Separator, tags: ["autodocs"] })

export const Horizontal = meta.story({ render: () => <div className="flex max-w-sm flex-col gap-3 text-sm">Steps<Separator />Requirements</div> })
export const Vertical = meta.story({ render: () => <div className="flex h-8 items-center gap-3 text-sm">Steps<Separator orientation="vertical" />Requirements</div> })
