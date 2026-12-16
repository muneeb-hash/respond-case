import { ContactPanel } from "@/components/contact-panel"
import { sampleConversations } from "@/lib/inbox-data"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: ContactPanel,
  tags: ["autodocs"],
  args: { conversation: sampleConversations[0] },
  decorators: [(Story) => <div className="w-80 rounded-panel bg-card ring-1 ring-border"><Story /></div>],
})

export const HotLead = meta.story()
export const NewLead = meta.story({ args: { conversation: sampleConversations[2] } })
export const Customer = meta.story({ args: { conversation: sampleConversations[1] } })
export const RealContact = meta.story({ args: { conversation: { ...sampleConversations[0], sample: false } } })
export const LongDetails = meta.story({ args: { conversation: { ...sampleConversations[0], name: "Alexandria Montgomery-Whitfield", contact: "alexandria.montgomery-whitfield@northwind.example" } } })
