import type { Brand } from "@/components/brand-icons"
import type { ChannelId } from "@/lib/channels"

export type CatalogId = Exclude<Brand, "meta">
export type ChannelGroup = "chat" | "social" | "direct" | "own"

export interface CatalogChannel {
  id: CatalogId
  name: string
  group: ChannelGroup
  /** What it does for you, in one short sentence. */
  description: string
  /** What has to exist before it can be connected. */
  needs: string
  sample: { question: string; answer: string }
}

export const channelGroups: { id: ChannelGroup; label: string }[] = [
  { id: "chat", label: "Chat apps" },
  { id: "social", label: "Social" },
  { id: "direct", label: "Email, SMS, calls" },
  { id: "own", label: "Website and custom" },
]

/**
 * Every channel on respond.io's help page (respond.io/help/channels, read December 2026).
 * Adding a channel is one entry here: the picker, search, filters and onboarding follow.
 */
export const catalog: CatalogChannel[] = [
  { id: "whatsapp", name: "WhatsApp", group: "chat", description: "Reply from your business number, under your business name.", needs: "A Facebook login and a business phone number", sample: { question: "Table for four on Friday?", answer: "19:30 is free. Book it?" } },
  { id: "telegram", name: "Telegram", group: "chat", description: "Chat through a Telegram bot. No business documents.", needs: "A Telegram account", sample: { question: "Is my order on its way?", answer: "It arrives tomorrow." } },
  { id: "messenger", name: "Messenger", group: "chat", description: "Answer people who message your Facebook Page.", needs: "A Facebook Page", sample: { question: "Do you ship to Cebu?", answer: "We do, in 3 to 5 days." } },
  { id: "instagram", name: "Instagram", group: "social", description: "Reply to direct messages from your followers.", needs: "An Instagram Business account", sample: { question: "Is the blue one in stock?", answer: "Yes, two left. Hold one?" } },
  { id: "tiktok", name: "TikTok", group: "social", description: "Talk to people who find you through TikTok.", needs: "A TikTok Business Account", sample: { question: "Where can I buy this?", answer: "Here is the link." } },
  { id: "line", name: "LINE", group: "chat", description: "Chat with customers through your LINE account.", needs: "A LINE Official Account", sample: { question: "Are you open today?", answer: "Until 18:00. Come by!" } },
  { id: "viber", name: "Viber", group: "chat", description: "Answer customers through your Viber bot.", needs: "A Viber chatbot", sample: { question: "Can I change my booking?", answer: "Of course. Which day?" } },
  { id: "wechat", name: "WeChat", group: "chat", description: "Chat with customers who use WeChat.", needs: "A WeChat account", sample: { question: "Do you have size 38?", answer: "Yes, in black and tan." } },
  { id: "email", name: "Email", group: "direct", description: "Read and answer customer email in the same Inbox.", needs: "An email inbox", sample: { question: "Could you resend my invoice?", answer: "It is attached." } },
  { id: "sms", name: "SMS", group: "direct", description: "Text customers who do not use a chat app.", needs: "An SMS provider account", sample: { question: "Running 10 min late", answer: "No problem, see you soon." } },
  { id: "rcs", name: "RCS", group: "direct", description: "Texts with pictures and a verified sender name.", needs: "A Twilio account", sample: { question: "Is this still available?", answer: "It is. Want photos?" } },
  { id: "calls", name: "Phone calls", group: "direct", description: "Talk to customers by phone from respond.io.", needs: "A Telnyx account", sample: { question: "Can someone call me?", answer: "Calling you now." } },
  { id: "webchat", name: "Website chat", group: "own", description: "Put a chat box on your own website.", needs: "A website you can edit", sample: { question: "Which plan fits me?", answer: "How many of you are there?" } },
  { id: "custom", name: "Custom channel", group: "own", description: "Bring in another messaging app through its API.", needs: "A developer and the app's API", sample: { question: "Hello from our own app", answer: "Hello! How can we help?" } },
]

export const catalogById = Object.fromEntries(catalog.map((c) => [c.id, c])) as Record<CatalogId, CatalogChannel>

/** The two setups this prototype builds in full: one that finishes in Meta's window, one that does not. */
export function isBuilt(id: CatalogId): id is ChannelId {
  return id === "whatsapp" || id === "telegram"
}
