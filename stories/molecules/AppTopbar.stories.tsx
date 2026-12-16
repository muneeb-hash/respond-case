import { fn } from "storybook/test"

import { AppSearch } from "@/components/app-search"
import { AppTopbar } from "@/components/app-topbar"
import { Button } from "@/components/ui/button"
import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: AppTopbar,
  tags: ["autodocs"],
  args: { homeHref: "/home", search: <AppSearch groups={[]} onSelect={fn()} />, children: <Button variant="ghost" size="sm">Help</Button> },
  parameters: { layout: "fullscreen", docs: { description: { component: "One bar across the whole app: logo, search, help. The sidebar and the page sit below it." } } },
  decorators: [(Story) => <SidebarProvider className="min-h-40 flex-col"><Story /></SidebarProvider>],
})

export const Default = meta.story()
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
