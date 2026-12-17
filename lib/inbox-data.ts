import type { Brand } from "@/components/brand-icons"

export type MessageFrom = "customer" | "agent" | "teammate" | "event"

export interface InboxMessage {
  id: string
  from: MessageFrom
  text: string
  time?: string
  /** Set on the first message of a day, e.g. "Today". */
  day?: string
}

/** Who answers next: the AI Agent, you, or a teammate by name. Nobody yet when it is not set. */
export type Assignee = "agent" | "you" | (string & {})

export interface Conversation {
  id: string
  name: string
  channel: Brand
  contact: string
  location: string
  language: string
  stage: "New lead" | "Hot lead" | "Customer"
  tags?: string[]
  assignee?: Assignee
  /** When the last message came, kept short: "2m", "3h", "Mon". */
  time: string
  /** The customer wrote last and a person has to answer. */
  waiting?: boolean
  unread: number
  /** What the AI Agent worked out, in one or two lines. */
  summary: string
  /** Made up, for a workspace with no messages yet. */
  sample?: boolean
  messages: InboxMessage[]
}

const samples: Omit<Conversation, "sample">[] = [
  {
    id: "sofia",
    name: "Sofia Reyes",
    channel: "whatsapp",
    contact: "+63 917 555 0142",
    location: "Manila, Philippines",
    language: "English",
    stage: "Hot lead",
    tags: ["Booking"],
    assignee: "agent",
    time: "2m",
    unread: 2,
    summary: "Wants a Saturday booking for two. 15:30 is on hold for her and she has said yes. Still asking about parking.",
    messages: [
      { id: "1", from: "customer", text: "hi! do you have anything free this saturday?", time: "10:41", day: "Today" },
      { id: "2", from: "agent", text: "Hi Sofia! Yes, Saturday has 11:00 and 15:30 open. How many people is it for?", time: "10:41" },
      { id: "3", from: "customer", text: "two of us", time: "10:43" },
      { id: "4", from: "customer", text: "15:30 sounds good", time: "10:43" },
      { id: "5", from: "event", text: "AI Agent moved Sofia to Hot lead" },
      { id: "6", from: "agent", text: "Great, I am holding 15:30 for two. Shall I confirm it under Sofia?", time: "10:43" },
      { id: "7", from: "customer", text: "yes pls!", time: "10:44" },
      { id: "8", from: "customer", text: "is there parking nearby? last time we drove around for 20 min 😅", time: "10:44" },
    ],
  },
  {
    id: "marcus",
    name: "Marcus Bell",
    channel: "telegram",
    contact: "@marcusbell",
    location: "Leeds, United Kingdom",
    language: "English",
    stage: "Customer",
    tags: ["Replacement", "Order 20418"],
    assignee: "you",
    time: "18m",
    waiting: true,
    unread: 1,
    summary: "Order 20418 arrived with a cracked lid. He has sent a photo and wants a replacement, not a refund.",
    messages: [
      { id: "1", from: "customer", text: "My order turned up with a cracked lid. Order 20418", time: "10:20", day: "Today" },
      { id: "2", from: "agent", text: "Sorry about that, Marcus. I have found order 20418. Could you send a photo of the lid?", time: "10:20" },
      { id: "3", from: "customer", text: "just sent it over", time: "10:26" },
      { id: "4", from: "customer", text: "Can I get a replacement rather than a refund? Need it before the weekend if thats possible", time: "10:26" },
      { id: "5", from: "event", text: "AI Agent handed this to you: replacement needs approval" },
    ],
  },
  {
    id: "noor",
    name: "Noor El-Sayed",
    channel: "instagram",
    contact: "@noor.elsayed",
    location: "Dubai, United Arab Emirates",
    language: "Arabic",
    stage: "New lead",
    time: "26m",
    waiting: true,
    unread: 3,
    summary: "Asks whether you ship to Dubai and how long it takes. Nobody has picked this up yet.",
    messages: [
      { id: "1", from: "customer", text: "مرحبا", time: "10:16", day: "Today" },
      { id: "2", from: "customer", text: "هل يوجد توصيل إلى دبي؟", time: "10:17" },
      { id: "3", from: "customer", text: "وكم يوم يستغرق؟", time: "10:18" },
    ],
  },
  {
    id: "alexandria",
    name: "Alexandria Montgomery-Whitfield",
    channel: "email",
    contact: "alexandria.mw@harbourfield.example",
    location: "Bristol, United Kingdom",
    language: "English",
    stage: "Hot lead",
    tags: ["Wholesale", "Quote sent"],
    assignee: "Priya Nair",
    time: "41m",
    unread: 0,
    summary: "Wholesale enquiry for 240 units. Priya sent a quote on Tuesday. She is checking it with finance.",
    messages: [
      { id: "1", from: "teammate", text: "Hi Alexandria, the quote for 240 units is attached. The price holds until the end of the month.", time: "15:12", day: "Tuesday" },
      { id: "2", from: "customer", text: "Thanks Priya. Looks fine to me, I just need our finance team to sign it off. Will come back to you by Thursday.", time: "10:03", day: "Today" },
    ],
  },
  {
    id: "aisha",
    name: "Aisha Rahman",
    channel: "instagram",
    contact: "@aisha.makes",
    location: "Kuala Lumpur, Malaysia",
    language: "English, Malay",
    stage: "New lead",
    assignee: "agent",
    time: "1h",
    unread: 0,
    summary: "Asked about delivery to Penang. Answered from your delivery policy.",
    messages: [
      { id: "1", from: "customer", text: "hi do you deliver to penang?", time: "09:32", day: "Today" },
      { id: "2", from: "agent", text: "We do. Delivery to Penang takes 2 to 3 days and is free over RM 150.", time: "09:32" },
      { id: "3", from: "customer", text: "ok perfect tq 🙏", time: "09:35" },
    ],
  },
  {
    id: "tobias",
    name: "Tobias Lindqvist",
    channel: "whatsapp",
    contact: "+46 70 555 01 33",
    location: "Malmö, Sweden",
    language: "English, Swedish",
    stage: "Customer",
    tags: ["Delivery"],
    assignee: "you",
    time: "1h",
    waiting: true,
    unread: 1,
    summary: "His parcel shows as delivered but he has not received it. The courier photo shows a different door.",
    messages: [
      { id: "1", from: "customer", text: "Hello. Tracking says delivered at 08:40, but there is nothing here", time: "09:11", day: "Today" },
      { id: "2", from: "agent", text: "Hi Tobias. I can see the delivery photo from the courier. Is this your front door?", time: "09:11" },
      { id: "3", from: "customer", text: "No thats not my door. I think it's number 14, I am at 41", time: "09:18" },
      { id: "4", from: "event", text: "AI Agent handed this to you: missing parcel" },
    ],
  },
  {
    id: "mei",
    name: "陳美玲",
    channel: "line",
    contact: "meiling.chen",
    location: "Taipei, Taiwan",
    language: "Chinese",
    stage: "Customer",
    assignee: "agent",
    time: "2h",
    unread: 0,
    summary: "Changed her pick-up from Friday to Saturday morning.",
    messages: [
      { id: "1", from: "customer", text: "你好,我想把星期五的取貨改到星期六可以嗎?", time: "08:27", day: "Today" },
      { id: "2", from: "agent", text: "可以的,已經幫您改到星期六上午十點。", time: "08:27" },
      { id: "3", from: "customer", text: "謝謝!", time: "08:30" },
    ],
  },
  {
    id: "kenji",
    name: "Kenji Mori",
    channel: "messenger",
    contact: "kenji.mori",
    location: "Osaka, Japan",
    language: "English, Japanese",
    stage: "Customer",
    tags: ["Invoice"],
    assignee: "you",
    time: "3h",
    unread: 0,
    summary: "Needed an invoice for last month. You sent it this morning.",
    messages: [
      { id: "1", from: "customer", text: "Could I get an invoice for last month?", time: "07:50", day: "Today" },
      { id: "2", from: "teammate", text: "Of course, sent to your email just now.", time: "08:05" },
      { id: "3", from: "customer", text: "Got it. Thanks!", time: "08:11" },
    ],
  },
  {
    id: "unknown",
    name: "+1 415 555 0119",
    channel: "sms",
    contact: "+1 415 555 0119",
    location: "United States",
    language: "English",
    stage: "New lead",
    time: "4h",
    waiting: true,
    unread: 1,
    summary: "One message, no name. Seems to be asking for prices.",
    messages: [{ id: "1", from: "customer", text: "how much", time: "06:58", day: "Today" }],
  },
  {
    id: "camila",
    name: "Camila Duarte",
    channel: "whatsapp",
    contact: "+55 11 5550 0188",
    location: "São Paulo, Brazil",
    language: "Portuguese",
    stage: "New lead",
    assignee: "agent",
    time: "Tue",
    unread: 0,
    summary: "Asked about monthly prices in Portuguese. Answered in Portuguese.",
    messages: [
      { id: "1", from: "customer", text: "oi! quanto custa o plano mensal?", time: "16:02", day: "Tuesday" },
      { id: "2", from: "agent", text: "Oi, Camila! Vou te enviar a tabela de preços agora mesmo.", time: "16:02" },
    ],
  },
  {
    id: "harbour",
    name: "Harbour Street Dental",
    channel: "webchat",
    contact: "reception@harbourstreet.example",
    location: "Auckland, New Zealand",
    language: "English",
    stage: "Hot lead",
    tags: ["Wholesale"],
    assignee: "Priya Nair",
    time: "Tue",
    unread: 0,
    summary: "Wants a monthly standing order for two clinics. Priya is setting it up.",
    messages: [
      { id: "1", from: "customer", text: "Hi, we run two clinics and would like the same order every month. Is that something you can set up or do we have to reorder each time?", time: "11:20", day: "Tuesday" },
      { id: "2", from: "teammate", text: "We can set that up for you. I will send the form this afternoon.", time: "11:46" },
    ],
  },
  {
    id: "yusuf",
    name: "Yusuf Demir",
    channel: "telegram",
    contact: "@ydemir",
    location: "Izmir, Türkiye",
    language: "English, Turkish",
    stage: "New lead",
    assignee: "agent",
    time: "Mon",
    unread: 0,
    summary: "Asked for opening hours. Answered, no reply since.",
    messages: [
      { id: "1", from: "customer", text: "what time do you open tomorrow", time: "21:14", day: "Monday" },
      { id: "2", from: "agent", text: "We open at 9:00 tomorrow and close at 18:00. Would you like to book a time?", time: "21:14" },
    ],
  },
]

/** Samples, so a new workspace shows what a working Inbox looks like before a channel exists. */
export const sampleConversations: Conversation[] = samples.map((c) => ({ ...c, sample: true }))

/** The first real conversation: the person messaging their own business. */
export function firstConversation(opts: {
  name: string
  channel: Brand
  contact: string
  reply: string
  /** The AI Agent's answer is in. */
  replied: boolean
  /** Who answers first, once that is decided. */
  replies?: "agent" | "team" | null
  /** The agent's name, when it marks how serious customers are. */
  sortedBy?: string
  /** An invited email, or "you". */
  takeover?: string | null
  /** It came through the shared test number, before any channel was connected. */
  test?: boolean
}): Conversation {
  const { replies, sortedBy, takeover, test = false } = opts
  const messages: InboxMessage[] = [
    { id: "1", from: "event", text: test ? "Test message, sent through our test number" : "First message on this channel" },
    { id: "2", from: "customer", text: "Hi, are you open on Saturday?", time: "Now" },
  ]
  if (opts.replied) {
    messages.push({ id: "3", from: "agent", text: opts.reply, time: "Now" })
    if (sortedBy) messages.push({ id: "4", from: "event", text: `${sortedBy} marked this customer as New lead` })
  }
  if (takeover) messages.push({ id: "5", from: "event", text: takeover === "you" ? "You take over when a person is needed" : `You invited ${takeover} to take over` })
  return {
    id: "first",
    name: opts.name,
    channel: opts.channel,
    contact: opts.contact,
    location: "Your own phone",
    language: "English",
    stage: "New lead",
    assignee: replies === "agent" ? "agent" : replies === "team" ? "you" : undefined,
    time: "Now",
    waiting: !replies,
    unread: replies ? 0 : 1,
    summary: test ? "This is you, trying the test number. Nothing is connected yet." : "This is you, testing the channel. It works.",
    messages,
  }
}
