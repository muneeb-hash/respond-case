import type { InboxMessage } from "@/lib/inbox-data"

/**
 * Ava is respond.io's own helper: it answers you about setting things up.
 * It never talks to customers. The agent a business creates lives in lib/agent.ts.
 * Its answers are scripted for the prototype.
 */
const answers: { match: RegExp; text: string }[] = [
  { match: /which number|personal|existing|business app/i, text: "A number that is not on WhatsApp yet is easiest. If yours is on the WhatsApp Business App, you can keep using it there. A personal number has to leave WhatsApp first, so back up your chats." },
  { match: /facebook|meta|log ?in/i, text: "Meta owns WhatsApp, so it checks your business there. You log in with Facebook, confirm your business and add your number. If you stop halfway, we keep your place." },
  { match: /cost|free|price|pay/i, text: "Receiving messages is always free. Meta charges when you write first, and for replies after the first 1,000 a month. You do not pay respond.io for messages." },
  { match: /template|which agent|agent do|ai agent/i, text: "Your AI Agent answers your customers first. Pick the template closest to your work: Support answers questions, Sales helps people buy, Receptionist sends them to the right person. You can change everything later." },
  { match: /teach|know|knowledge/i, text: "Add your website or a file under What it knows. Your agent answers from that. Then ask it a question in the test chat, where no customer sees it." },
  { match: /teammate|invite|team/i, text: "Invite them by email in the last step of Get started. They join the same Inbox and see every chat from the start." },
]

export function avaTurn(question: string): Omit<InboxMessage, "id">[] {
  const hit = answers.find((a) => a.match.test(question))
  return [{ from: "agent", text: hit?.text ?? "I can help with channels, your AI Agent and your team. For anything else, open Help at the top to reach a person at respond.io." }]
}

/** Questions that fit the page someone is on. */
export function avaStarters(pathname: string) {
  if (pathname.startsWith("/channels/") && pathname !== "/channels/connect") return ["Which number should I use?", "Why do I log in to Facebook?", "What does it cost?"]
  return ["Which number should I use?", "What does an AI Agent do?", "How do I invite a teammate?"]
}
