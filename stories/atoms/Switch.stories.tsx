import { Switch } from "@/components/ui/switch"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Switch, tags: ["autodocs"], decorators: [(Story) => <div className="flex max-w-sm flex-col gap-4"><Story /></div>] })

export const States = meta.story({ render: () => <div className="flex gap-4"><Switch aria-label="Off" /><Switch aria-label="On" defaultChecked /><Switch aria-label="Disabled" disabled /><Switch aria-label="On, disabled" disabled defaultChecked /></div> })
