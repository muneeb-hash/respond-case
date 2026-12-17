import type { Prerequisite } from "@/components/prerequisites"
import type { Step } from "@/components/step-list"

export type ChannelId = "whatsapp" | "telegram"

export interface ChannelStepDef {
  id: string
  title: string
  description: string
  external?: boolean
  externalWith?: string
  estimate?: string
  actionLabel: string
  /** Finishing this step is what connects the channel. Without it, finishing every step does. */
  connects?: boolean
  /** What happens outside this product, step by step, so there are no surprises. */
  outside?: string[]
  /** Can be left for later without breaking the channel. */
  optional?: boolean
}

export interface ChannelDef {
  id: ChannelId
  name: string
  blurb: string
  bestFor: string
  effort: string
  badge?: string
  estimate: string
  prerequisites: Prerequisite[]
  /** The written guide for this channel, behind "Read the guide". */
  guideHref: string
  /** respond.io's own video, taken from its help page. */
  video: { youtubeId: string; title: string; year: number }
  steps: ChannelStepDef[]
}

export const channels: Record<ChannelId, ChannelDef> = {
  whatsapp: {
    id: "whatsapp",
    name: "WhatsApp",
    blurb: "Reply from your business number. Customers see your business name.",
    bestFor: "Customers who already text you",
    effort: "About 10 min, mostly in Meta's window",
    estimate: "10 minutes",
    prerequisites: [
      { id: "login", label: "A Facebook login", hint: "One that can manage your business." },
      { id: "phone", label: "A phone number for the business", hint: "It has to receive a code." },
    ],
    guideHref: "https://respond.io/help/whatsapp/whatsapp-api-quick-start",
    video: { youtubeId: "rUJY31yKw-M", title: "How to connect WhatsApp to respond.io", year: 2023 },
    steps: [
      {
        id: "number",
        title: "Choose your number",
        description: "What do you have today? Your answer decides the fastest way in.",
        actionLabel: "Continue",
      },
      {
        id: "details",
        title: "Check your details",
        description: "Meta asks for all of this. Fill it in once and we pass it on.",
        actionLabel: "Save and continue",
      },
      {
        id: "connect-meta",
        title: "Connect with Meta",
        description: "WhatsApp belongs to Meta, so you log in and add your number in their window.",
        outside: ["Log in with Facebook", "Choose your business", "Add your number and its code", "Allow respond.io to connect"],
        external: true,
        externalWith: "Meta",
        actionLabel: "Continue in Meta",
        connects: true,
      },
      {
        id: "first-message",
        title: "Send your first message",
        description: "Write from your own phone.",
        actionLabel: "Open Inbox",
      },
    ],
  },
  telegram: {
    id: "telegram",
    name: "Telegram",
    blurb: "Connect a Telegram bot. No business documents needed.",
    bestFor: "Seeing respond.io work today",
    effort: "About 5 min",
    badge: "Quickest",
    estimate: "5 minutes",
    prerequisites: [
      { id: "account", label: "A Telegram account", hint: "On your phone or desktop." },
    ],
    guideHref: "https://respond.io/help/telegram",
    video: { youtubeId: "ReoNR1G8gJs", title: "How to connect Telegram to respond.io", year: 2023 },
    steps: [
      {
        id: "create-bot",
        title: "Create a bot in Telegram",
        description: "BotFather is Telegram's own bot for making bots. It takes three messages.",
        outside: ["Send /newbot to BotFather", "Choose a name and a username", "Copy the token it replies with"],
        external: true,
        externalWith: "Telegram",
        estimate: "2 min",
        actionLabel: "Open BotFather",
      },
      {
        id: "paste-token",
        title: "Paste your bot token",
        description: "The token lets respond.io send and receive as your bot.",
        estimate: "1 min",
        actionLabel: "Paste token",
      },
      {
        id: "send-test",
        title: "Send a test message",
        description: "Last check. Your bot says hello so you know it works.",
        estimate: "1 min",
        optional: true,
        actionLabel: "Send test message",
      },
    ],
  },
}

export function buildSteps(channel: ChannelDef, statuses: Record<string, Step["status"]>, opts: { messageArrived: boolean }): Step[] {
  return channel.steps.map((def) => ({
    id: def.id,
    title: def.title,
    description: def.description,
    external: def.external,
    externalWith: def.externalWith,
    estimate: def.estimate,
    actionLabel: def.actionLabel,
    // Only a real message finishes the last step.
    status: def.id === "first-message" && opts.messageArrived ? "done" : (statuses[def.id] ?? "not-started"),
  }))
}
