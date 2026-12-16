import { ChannelPhone } from "@/components/channel-phone"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: ChannelPhone,
  tags: ["autodocs"],
  args: {
    channel: "whatsapp",
    businessName: "Tide & Clay",
    messages: [
      { id: "1", from: "customer", text: "Hi, are you open on Saturday?" },
      { id: "2", from: "business", text: "We are, from 9:00 to 18:00." },
    ],
  },
  parameters: { docs: { description: { component: "What the customer sees. Sits beside setup and updates as steps finish, so abstract steps have a visible result." } } },
})

export const WhatsApp = meta.story()
export const Telegram = meta.story({ args: { channel: "telegram", address: "@tideandclay_bot" } })
export const BusinessTyping = meta.story({ args: { typing: true, messages: [{ id: "1", from: "customer", text: "Hi, are you open on Saturday?" }] } })
export const NumberConnected = meta.story({ args: { address: "+60 12 345 6789", messages: [{ id: "1", from: "business", text: "Hello from Tide & Clay! This chat is connected and ready." }] } })
export const NoMessages = meta.story({ args: { messages: [] } })
export const LongBusinessName = meta.story({ args: { businessName: "Northwind Traders International Holdings" } })
