import type { Brand } from "@/components/brand-icons"
import type { PersonId } from "@/components/person-avatar"

export type MessageFrom = "customer" | "agent" | "teammate" | "event"

export interface InboxMessage {
  id: string
  from: MessageFrom
  text: string
  time?: string
}

/** Who answers next. "agent" is the AI Agent, "you" is a person. */
export type Handler = "agent" | "you"

export interface Conversation {
  id: string
  person: PersonId
  name: string
  channel: Brand
  contact: string
  location: string
  stage: "New lead" | "Hot lead" | "Customer"
  handler: Handler
  time: string
  unread: number
  /** What the AI Agent worked out, in one line. */
  summary: string
  /** Shown as "Sample" so nobody mistakes it for a real customer. */
  sample?: boolean
  messages: InboxMessage[]
}

/** Labelled samples, so a new workspace shows what the Inbox does before a channel exists. */
export const sampleConversations: Conversation[] = [
  {
    id: "sofia",
    person: "sofia",
    name: "Sofia Reyes",
    channel: "whatsapp",
    contact: "+63 917 555 0142",
    location: "Manila, Philippines",
    stage: "Hot lead",
    handler: "agent",
    time: "2 min",
    unread: 2,
    summary: "Wants a Saturday booking for two. Slot offered, waiting for a yes.",
    sample: true,
    messages: [
      { id: "1", from: "customer", text: "Hi! Do you have anything free this Saturday?", time: "10:41" },
      { id: "2", from: "agent", text: "Hi Sofia! Yes, Saturday has 11:00 and 15:30 open. How many people is it for?", time: "10:41" },
      { id: "3", from: "customer", text: "Two of us. 15:30 sounds good", time: "10:43" },
      { id: "4", from: "event", text: "AI Agent moved Sofia to Hot lead" },
      { id: "5", from: "agent", text: "Great, I am holding 15:30 for two. Shall I confirm it under Sofia?", time: "10:43" },
      { id: "6", from: "customer", text: "Yes please!", time: "10:44" },
      { id: "7", from: "customer", text: "Is there parking nearby?", time: "10:44" },
    ],
  },
  {
    id: "marcus",
    person: "marcus",
    name: "Marcus Bell",
    channel: "telegram",
    contact: "@marcusbell",
    location: "Leeds, United Kingdom",
    stage: "Customer",
    handler: "you",
    time: "18 min",
    unread: 1,
    summary: "Order arrived damaged. AI Agent collected photos and passed it to you.",
    sample: true,
    messages: [
      { id: "1", from: "customer", text: "My order turned up with a cracked lid. Order 20418.", time: "10:20" },
      { id: "2", from: "agent", text: "Sorry about that, Marcus. I have found order 20418. Could you send a photo of the lid?", time: "10:20" },
      { id: "3", from: "customer", text: "Just sent it over. Can I get a replacement rather than a refund?", time: "10:26" },
      { id: "4", from: "event", text: "AI Agent handed this to you: replacement needs approval" },
    ],
  },
  {
    id: "aisha",
    person: "aisha",
    name: "Aisha Rahman",
    channel: "instagram",
    contact: "@aisha.makes",
    location: "Kuala Lumpur, Malaysia",
    stage: "New lead",
    handler: "agent",
    time: "1 hr",
    unread: 0,
    summary: "Asked about delivery to Penang. Answered from your delivery policy.",
    sample: true,
    messages: [
      { id: "1", from: "customer", text: "Do you deliver to Penang?", time: "09:32" },
      { id: "2", from: "agent", text: "We do. Delivery to Penang takes 2 to 3 days and is free over RM 150.", time: "09:32" },
      { id: "3", from: "customer", text: "Perfect, thank you", time: "09:35" },
    ],
  },
  {
    id: "kenji",
    person: "kenji",
    name: "Kenji Mori",
    channel: "messenger",
    contact: "kenji.mori",
    location: "Osaka, Japan",
    stage: "Customer",
    handler: "you",
    time: "3 hr",
    unread: 0,
    summary: "Invoice request. You sent it this morning.",
    sample: true,
    messages: [
      { id: "1", from: "customer", text: "Could I get an invoice for last month?", time: "07:50" },
      { id: "2", from: "teammate", text: "Of course, sent to your email just now.", time: "08:05" },
      { id: "3", from: "customer", text: "Got it. Thanks!", time: "08:11" },
    ],
  },
  {
    id: "camila",
    person: "camila",
    name: "Camila Duarte",
    channel: "whatsapp",
    contact: "+55 11 5550 0188",
    location: "Sao Paulo, Brazil",
    stage: "New lead",
    handler: "agent",
    time: "Yesterday",
    unread: 0,
    summary: "Asked about prices in Portuguese. Answered in Portuguese.",
    sample: true,
    messages: [
      { id: "1", from: "customer", text: "Oi! Quanto custa o plano mensal?", time: "16:02" },
      { id: "2", from: "agent", text: "Oi, Camila! Vou te enviar a tabela de preços agora mesmo.", time: "16:02" },
    ],
  },
]

/** The first real conversation: the person messaging their own business. */
export function firstConversation(opts: {
  name: string
  channel: Brand
  contact: string
  reply: string
  replied: boolean
}): Conversation {
  const messages: InboxMessage[] = [
    { id: "1", from: "event", text: "First message on this channel" },
    { id: "2", from: "customer", text: "Hi, are you open on Saturday?", time: "Now" },
  ]
  if (opts.replied) messages.push({ id: "3", from: "agent", text: opts.reply, time: "Now" })
  return {
    id: "first",
    person: "you",
    name: opts.name,
    channel: opts.channel,
    contact: opts.contact,
    location: "Your own phone",
    stage: "New lead",
    handler: "agent",
    time: "Now",
    unread: opts.replied ? 0 : 1,
    summary: "This is you, testing the channel. It works.",
    messages,
  }
}
