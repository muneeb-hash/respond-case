import { Artwork } from "@/components/artwork"
import { brandColor } from "@/components/brand-icons"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: Artwork,
  tags: ["autodocs"],
  args: { tone: "dawn" },
  parameters: { docs: { description: { component: "The brand picture: light over a horizon, painted from tokens, so there are no image files to load. Decorative, and still when someone prefers reduced motion." } } },
  decorators: [(Story) => <div className="relative h-80 overflow-hidden rounded-panel"><Story /></div>],
})

export const Dawn = meta.story()
export const Horizon = meta.story({ args: { tone: "horizon" } })
export const HorizonWithScrim = meta.story({ args: { tone: "horizon", scrim: "left" } })
export const WhatsApp = meta.story({ args: { tone: "whatsapp" } })
export const Telegram = meta.story({ args: { tone: "telegram" } })
export const Mist = meta.story({ args: { tone: "mist" } })
export const ChannelColour = meta.story({ args: { tint: brandColor("viber"), still: true } })
export const Still = meta.story({ args: { still: true } })
