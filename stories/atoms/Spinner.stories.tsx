import { Spinner } from "@/components/ui/spinner"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Spinner, tags: ["autodocs"] })

export const Default = meta.story()
export const Sizes = meta.story({ render: () => <div className="flex items-center gap-4"><Spinner /><Spinner className="size-6" /><Spinner className="size-8" /></div> })
