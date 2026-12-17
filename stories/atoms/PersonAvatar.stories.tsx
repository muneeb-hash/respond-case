import { AgentAvatar, HelperAvatar, PersonAvatar } from "@/components/person-avatar"
import preview from "../../.storybook/preview"

const people = ["Sofia Reyes", "Marcus Bell", "Noor El-Sayed", "陳美玲", "Tobias Lindqvist", "+1 415 555 0119", "Yusuf"]
const meta = preview.meta({
  component: PersonAvatar,
  tags: ["autodocs"],
  args: { name: "Sofia Reyes", size: "lg" },
  parameters: { docs: { description: { component: "Initials on one of five quiet colours. The same name always gets the same colour. The badge shows the channel they wrote from." } } },
})

export const Default = meta.story()
export const AnyName = meta.story({ render: () => <div className="flex flex-wrap gap-4">{people.map((p) => <PersonAvatar key={p} name={p} size="lg" />)}</div> })
export const WithChannel = meta.story({
  render: () => (
    <div className="flex gap-4">
      <PersonAvatar name="Sofia Reyes" channel="whatsapp" />
      <PersonAvatar name="Marcus Bell" channel="telegram" />
      <PersonAvatar name="Aisha Rahman" channel="instagram" />
      <PersonAvatar name="Kenji Mori" channel="messenger" />
    </div>
  ),
})
export const Sizes = meta.story({
  render: () => (
    <div className="flex items-center gap-4">
      <PersonAvatar name="Camila Duarte" size="xs" />
      <PersonAvatar name="Camila Duarte" size="sm" />
      <PersonAvatar name="Camila Duarte" />
      <PersonAvatar name="Camila Duarte" size="lg" />
    </div>
  ),
})
export const Agent = meta.story({ name: "AI Agent", render: () => <div className="flex items-center gap-4"><AgentAvatar size="sm" /><AgentAvatar /><AgentAvatar size="lg" /></div> })

/** Ava, respond.io's helper. A different colour and shape from the agents you create. */
export const Helper = meta.story({ render: () => <div className="flex items-center gap-4"><HelperAvatar size="sm" /><HelperAvatar /><HelperAvatar size="lg" /></div> })
