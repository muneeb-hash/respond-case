import type { InboxMessage } from "@/lib/inbox-data"
import type { ReasonId } from "@/lib/onboarding"

export type AgentTone = "friendly" | "concise" | "formal"
export type AgentTemplateId = "support" | "sales" | "receptionist" | "scratch"
export type AgentSkillId = "sort" | "handover" | "close"

export interface KnowledgeSource {
  kind: "link" | "file"
  name: string
}

/** The agent a business creates for its own customers. Not to be confused with Ava, which helps you use respond.io. */
export interface AgentConfig {
  template: AgentTemplateId
  name: string
  tone: AgentTone
  /** What it should do, in plain words. */
  job: string
  skills: Record<AgentSkillId, boolean>
  hours: string
  sources: KnowledgeSource[]
}

export interface AgentTemplate {
  id: AgentTemplateId
  /** Also its first name. Empty when starting from scratch. */
  name: string
  description: string
  /** One exchange that shows what it is like. */
  sample: { question: string; answer: string }
  job: (company: string) => string
  skills: AgentConfig["skills"]
}

/** respond.io's own three templates. Each one arrives filled in with the company's name. */
export const agentTemplates: AgentTemplate[] = [
  {
    id: "support",
    name: "Support Agent",
    description: "Answers questions from what you teach it, and calls a person when it cannot help.",
    sample: { question: "My order arrived damaged", answer: "Sorry about that. What is your order number?" },
    job: (c) => `Answer questions from customers of ${c}. Use only what you know. If you are not sure, or they ask for a person, hand over.`,
    skills: { sort: false, handover: true, close: true },
  },
  {
    id: "sales",
    name: "Sales Agent",
    description: "Finds out what people need, suggests a product, and brings in your team to close.",
    sample: { question: "How much is this one?", answer: "Happy to help. Is it for you, or a gift?" },
    job: (c) => `Help people buy from ${c}. Ask what they need, suggest one product that fits, and take their name. When they are ready to buy, hand over.`,
    skills: { sort: true, handover: true, close: false },
  },
  {
    id: "receptionist",
    name: "Receptionist",
    description: "Greets everyone, asks one question, and sends them to the right person.",
    sample: { question: "Hi!", answer: "Welcome! Are you looking to buy, or do you need help with an order?" },
    job: (c) => `Welcome everyone who writes to ${c}. Ask one question to find out if they want to buy, are looking around, or are already a customer. Then hand over.`,
    skills: { sort: true, handover: true, close: false },
  },
]

export const agentSkills: { id: AgentSkillId; label: string; description: string }[] = [
  { id: "handover", label: "Hand over to a person", description: "When it is unsure, or someone asks." },
  { id: "sort", label: "Mark how serious someone is", description: "Your team sees New lead or Hot lead." },
  { id: "close", label: "Close finished chats", description: "Once the customer has their answer." },
]

const reasonToTemplate: Partial<Record<ReasonId, AgentTemplateId>> = {
  checkout: "sales", quotes: "sales", payment: "sales", appointments: "receptionist", classes: "receptionist", support: "support", broadcasts: "support",
}

/** The template that fits the answers from sign-up. */
export function suggestedTemplate(reasons: ReasonId[]): AgentTemplateId {
  return reasons.map((r) => reasonToTemplate[r]).find(Boolean) ?? "support"
}

export function newAgent(id: AgentTemplateId, company: string): AgentConfig {
  const t = agentTemplates.find((x) => x.id === id)
  return {
    template: id,
    name: t?.name ?? "",
    tone: "friendly",
    job: t?.job(company) ?? "",
    skills: t?.skills ?? { sort: false, handover: true, close: false },
    hours: "Monday to Saturday, 9:00 to 18:00",
    sources: [],
  }
}

/** Plays the agent in previews before someone has created their own. */
export const exampleAgent: AgentConfig = { ...newAgent("support", "your business"), name: "AI Agent" }

const price = /price|cost|how much/
const refund = /refund|return|damaged|broken/
const booking = /book|appointment|slot|table|reserve|trial/
const payment = /\bpay\b|payment/
const person = /human|person|someone|agent/

/** Scripted answers for the prototype. They read the live settings, so edits show up in the next reply. */
export function agentReply(question: string, a: AgentConfig): string {
  const q = question.toLowerCase()
  // Nobody is happy to hear that something arrived broken.
  const opener = { friendly: /damaged|broken/.test(q) ? "Sorry about that. " : "Happy to help! ", concise: "", formal: "Thank you for your message. " }[a.tone]
  const { handover } = a.skills
  if (/hour|open|close|saturday|sunday|weekend/.test(q)) return a.hours ? `${opener}We are open ${a.hours}.` : `${opener}I do not have our opening hours yet.`
  if (person.test(q)) return handover ? `${opener}I am connecting you to a teammate now.` : `${opener}I can answer most questions here. What do you need?`
  if (a.template === "receptionist") return `${opener}Are you looking to buy, looking around, or already a customer?`
  if (refund.test(q))
    return handover
      ? `${opener}Share your order number and I will pass this to a teammate who can approve it.`
      : `${opener}Share your order number and I will start the return.`
  if (booking.test(q)) return `${opener}Which day suits you? I will check what is free.`
  if (payment.test(q)) return `${opener}Yes. Share your order number and I will send a payment link.`
  if (price.test(q)) return a.template === "sales" ? `${opener}Which item is it, and is it for you or a gift? I will send the price and what fits best.` : `${opener}Tell me which item you are looking at and I will send the price.`
  return handover ? `${opener}I am not certain about that one, so I will ask a teammate rather than guess.` : `${opener}I do not have that answer yet.`
}

/** What the agent would do besides answering, so the test chat shows its skills at work. */
export function agentActions(question: string, a: AgentConfig): string[] {
  const q = question.toLowerCase()
  const name = a.name || "Your agent"
  const actions: string[] = []
  if (a.skills.sort) actions.push(`${name} marked this customer as ${price.test(q) || booking.test(q) || payment.test(q) ? "Hot lead" : "New lead"}`)
  if (a.skills.handover && (refund.test(q) || person.test(q))) actions.push(`${name} asked your team to take over`)
  return actions
}

/** One answer in the test chat: the reply, then what it did. */
export function agentTurn(question: string, a: AgentConfig): Omit<InboxMessage, "id">[] {
  return [{ from: "agent", text: agentReply(question, a) }, ...agentActions(question, a).map((text) => ({ from: "event" as const, text }))]
}
