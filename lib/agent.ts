export type AgentTone = "friendly" | "concise" | "formal"

export interface AgentConfig {
  name: string
  tone: AgentTone
  /** Plain text the agent answers from. */
  hours: string
  handover: boolean
}

export const defaultAgent: AgentConfig = {
  name: "Ava",
  tone: "friendly",
  hours: "Monday to Saturday, 9:00 to 18:00",
  handover: true,
}

/** Scripted answers for the prototype. They read the live settings, so edits show up in the next reply. */
export function agentReply(question: string, a: AgentConfig): string {
  const q = question.toLowerCase()
  const opener = { friendly: "Happy to help! ", concise: "", formal: "Thank you for your message. " }[a.tone]
  if (/hour|open|close|saturday|sunday|weekend/.test(q)) return `${opener}We are open ${a.hours}.`
  if (/refund|return|damaged|broken/.test(q))
    return a.handover
      ? `${opener}Share your order number and I will pass this to a teammate who can approve it.`
      : `${opener}Share your order number and I will start the return.`
  if (/book|appointment|slot|table|reserve/.test(q)) return `${opener}Which day suits you? I will check what is free.`
  if (/\bpay\b|payment/.test(q)) return `${opener}Yes. Share your order number and I will send a payment link.`
  if (/price|cost|how much/.test(q)) return `${opener}Tell me which item you are looking at and I will send the price.`
  if (/human|person|someone|agent/.test(q))
    return a.handover ? `${opener}I am connecting you to a teammate now.` : `${opener}I can answer most questions here. What do you need?`
  return a.handover
    ? `${opener}I am not certain about that one, so I will ask a teammate rather than guess.`
    : `${opener}I do not have that answer yet.`
}
