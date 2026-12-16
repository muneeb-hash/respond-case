import { Kbd, KbdGroup } from "@/components/ui/kbd"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Kbd, tags: ["autodocs"], args: { children: "⌘ K" } })

export const Default = meta.story()
export const Group = meta.story({ render: () => <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup> })
