import { AgentAvatar, PersonAvatar, type PersonId } from "@/components/person-avatar"
import preview from "../../.storybook/preview"

const people: PersonId[] = ["sofia", "marcus", "aisha", "kenji", "camila", "you"]
const meta = preview.meta({
  component: PersonAvatar,
  tags: ["autodocs"],
  args: { person: "sofia", size: "lg" },
  parameters: { docs: { description: { component: "Illustrated people drawn from tokens. No stock photos and no real faces. The badge shows the channel they wrote from." } } },
})

export const Default = meta.story()
export const Everyone = meta.story({ render: () => <div className="flex flex-wrap gap-4">{people.map((p) => <PersonAvatar key={p} person={p} size="lg" />)}</div> })
export const WithChannel = meta.story({
  render: () => (
    <div className="flex gap-4">
      <PersonAvatar person="sofia" channel="whatsapp" />
      <PersonAvatar person="marcus" channel="telegram" />
      <PersonAvatar person="aisha" channel="instagram" />
      <PersonAvatar person="kenji" channel="messenger" />
    </div>
  ),
})
export const Sizes = meta.story({ render: () => <div className="flex items-center gap-4"><PersonAvatar person="camila" size="sm" /><PersonAvatar person="camila" /><PersonAvatar person="camila" size="lg" /></div> })
export const Agent = meta.story({ name: "AI Agent", render: () => <div className="flex items-center gap-4"><AgentAvatar size="sm" /><AgentAvatar /><AgentAvatar size="lg" /></div> })
