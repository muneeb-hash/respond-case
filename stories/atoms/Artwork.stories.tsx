import { Artwork } from "@/components/artwork"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: Artwork,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "The brand picture: light over a horizon, painted from tokens, so there are no image files to load. Used at sign-up and on the Get started page only. Decorative, and still when someone prefers reduced motion." } } },
  decorators: [(Story) => <div className="relative h-80 overflow-hidden rounded-surface"><Story /></div>],
})

export const Default = meta.story()
export const WithScrim = meta.story({ args: { scrim: true } })
export const Still = meta.story({ args: { still: true } })
