import { Skeleton } from "@/components/ui/skeleton"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Skeleton, tags: ["autodocs"] })

export const Lines = meta.story({
  render: () => (
    <div className="flex max-w-sm flex-col gap-2">
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-3 w-3/4" />
      <Skeleton className="h-3 w-2/3" />
    </div>
  ),
})
