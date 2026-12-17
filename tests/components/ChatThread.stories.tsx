import { ChatThread } from "@/components/chat-thread"
import { sampleConversations } from "@/lib/inbox-data"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: ChatThread,
  args: { messages: sampleConversations[0].messages, name: "Sofia Reyes", agentName: "Support Agent" },
  parameters: { docs: { description: { component: "Customers on the left, your side on the right. AI replies are tinted and always labelled AI, so nobody mistakes them for a teammate. Messages sent in a row share one face and one time." } } },
  decorators: [(Story) => <div className="flex h-[34rem] max-w-xl flex-col rounded-surface bg-card ring-1 ring-border"><Story /></div>],
})

export const AgentConversation = meta.story()
export const HandedToYou = meta.story({ args: { messages: sampleConversations[1].messages, name: "Marcus Bell" } })
export const TeammateReplied = meta.story({ args: { messages: sampleConversations[3].messages, name: "Alexandria Montgomery-Whitfield", teammate: "Priya Nair", mine: false } })
export const YouReplied = meta.story({ args: { messages: sampleConversations[7].messages, name: "Kenji Mori", teammate: "Dana Cole" } })
export const RightToLeft = meta.story({ args: { messages: sampleConversations[2].messages, name: "Noor El-Sayed" } })
export const AgentTyping = meta.story({ args: { messages: sampleConversations[0].messages.slice(0, 1), typing: true } })
export const LongMessage = meta.story({
  args: {
    messages: [{ id: "1", from: "customer", text: "Hi, I ordered two items last week and only one arrived, and the one that arrived is the wrong colour. I need both by Friday because they are a present. Can you tell me what my options are, and whether I have to post the wrong one back first?", time: "10:02" }],
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
