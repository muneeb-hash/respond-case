import { ChannelIcon, Logo, type Brand } from "@/components/brand-icons"
import { catalog } from "@/lib/channel-catalog"
import preview from "../../.storybook/preview"

const brands: Brand[] = catalog.map((c) => c.id)
const meta = preview.meta({ component: ChannelIcon, tags: ["autodocs"], args: { brand: "whatsapp" } })

export const Default = meta.story()
export const Channels = meta.story({ render: () => <div className="flex flex-wrap gap-4">{brands.map((b) => <ChannelIcon key={b} brand={b} />)}</div> })
export const Sizes = meta.story({ render: () => <div className="flex items-center gap-4">{(["xs", "sm", "md", "lg"] as const).map((s) => <ChannelIcon key={s} brand="telegram" size={s} />)}</div> })
export const LogoAndMark = meta.story({ render: () => <div className="flex items-center gap-8"><Logo /><Logo compact /></div> })
