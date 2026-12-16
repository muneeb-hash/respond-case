import { Bubble, BubbleContent } from "@/components/ui/bubble"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Bubble, tags: ["autodocs"] })
const variants = ["secondary", "tinted", "default", "muted", "outline", "destructive"] as const

export const Variants = meta.story({ render: () => <div className="flex max-w-md flex-col gap-3">{variants.map((v) => <Bubble key={v} variant={v}><BubbleContent>{v}</BubbleContent></Bubble>)}</div> })
