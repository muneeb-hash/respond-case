import { ChatThread } from "@/components/chat-thread"
import { sampleConversations } from "@/lib/inbox-data"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: ChatThread,
  tags: ["autodocs"],
  args: { messages: sampleConversations[0].messages, person: "sofia", channel: "whatsapp", agentName: "Ava" },
  parameters: { docs: { description: { component: "Customers on the left, your side on the right. AI replies are tinted and always labelled AI, so nobody mistakes them for a teammate." } } },
  decorators: [(Story) => <div className="flex h-[34rem] max-w-xl flex-col rounded-panel bg-card ring-1 ring-border"><Story /></div>],
})

export const AgentConversation = meta.story()
export const HandedToYou = meta.story({ args: { messages: sampleConversations[1].messages, person: "marcus", channel: "telegram" } })
export const TeammateReplied = meta.story({ args: { messages: sampleConversations[3].messages, person: "kenji", channel: "messenger" } })
export const AgentTyping = meta.story({ args: { messages: sampleConversations[0].messages.slice(0, 1), typing: true } })
export const LongMessage = meta.story({
  args: {
    messages: [{ id: "1", from: "customer", text: "Hi, I ordered two items last week and only one arrived, and the one that arrived is the wrong colour. I need both by Friday because they are a present. Can you tell me what my options are, and whether I have to post the wrong one back first?", time: "10:02" }],
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
