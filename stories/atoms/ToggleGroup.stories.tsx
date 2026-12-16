import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: ToggleGroup, tags: ["autodocs"], decorators: [(Story) => <div className="flex max-w-sm flex-col gap-4"><Story /></div>] })

export const States = meta.story({
  render: () => (
    <>
      <ToggleGroup aria-label="Filter" defaultValue={["all"]}><ToggleGroupItem value="all">All</ToggleGroupItem><ToggleGroupItem value="unread">Unread</ToggleGroupItem></ToggleGroup>
      <ToggleGroup aria-label="Tone" variant="outline" defaultValue={["b"]}><ToggleGroupItem value="a">Friendly</ToggleGroupItem><ToggleGroupItem value="b">Concise</ToggleGroupItem><ToggleGroupItem value="c" disabled>Formal</ToggleGroupItem></ToggleGroup>
    </>
  ),
})
