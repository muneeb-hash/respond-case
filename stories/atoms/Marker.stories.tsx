import { SparklesIcon } from "lucide-react"

import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Marker, tags: ["autodocs"] })

export const Variants = meta.story({
  render: () => (
    <div className="flex max-w-md flex-col gap-4">
      <Marker variant="separator"><MarkerContent>Today</MarkerContent></Marker>
      <Marker variant="separator"><MarkerIcon><SparklesIcon /></MarkerIcon><MarkerContent>AI Agent handed this to you</MarkerContent></Marker>
      <Marker><MarkerContent>Plain note</MarkerContent></Marker>
    </div>
  ),
})
