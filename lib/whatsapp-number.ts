/** The four situations people are in when WhatsApp setup asks for a number. */
export type NumberKind = "business-app" | "personal" | "new" | "none"

export interface NumberAnswer {
  id: NumberKind
  label: string
  hint: string
  /** The answer to "can I use it?", in a few words. */
  verdict: string
  /** What to know before going on. Short sentences, most important first. */
  facts: string[]
  /** The number works, but another one is the better choice. */
  caution?: boolean
  /** What to have within reach before Meta's window opens. */
  ready: string[]
  /** What Meta's third screen asks for. */
  metaScreen: string
}

const facebook = "A Facebook login that manages your business"

/**
 * Advice checked against respond.io's setup page and its WhatsApp quick start
 * (respond.io/help/whatsapp/whatsapp-api-quick-start), December 2026.
 */
export const numberAnswers: NumberAnswer[] = [
  {
    id: "business-app",
    label: "WhatsApp Business app",
    hint: "I already use it with customers",
    verdict: "Keep your number and your app",
    facts: [
      "Open the app at least every 14 days to stay connected.",
      "Past chats stay on your phone. They do not move in.",
      "Calls do not work in respond.io with this number.",
    ],
    ready: [facebook, "Your phone, with the WhatsApp Business app open"],
    metaScreen: "Enter your number and confirm it in the app",
  },
  {
    id: "personal",
    label: "Personal WhatsApp",
    hint: "It is my own number",
    verdict: "A different number is better",
    facts: ["To use this one, you first have to delete its WhatsApp account.", "Keep it for friends and family, and give customers a number of their own."],
    caution: true,
    ready: [facebook, "This number, after you delete its WhatsApp account"],
    metaScreen: "Add your number and its code",
  },
  {
    id: "new",
    label: "Not on WhatsApp yet",
    hint: "A mobile or landline number",
    verdict: "This is the simplest way",
    facts: ["Meta sends it a code by text or call, so keep the phone close.", "Customers see your business name next to it."],
    ready: [facebook, "The phone for this number, to receive a code"],
    metaScreen: "Add your number and its code",
  },
  {
    id: "none",
    label: "I have no number",
    hint: "Or I want to try it first",
    verdict: "Start with Meta's free test number",
    facts: ["It is for testing only, so do not give it to customers.", "Add your own number when you have one. Your setup stays."],
    ready: [facebook],
    metaScreen: "Pick the free test number",
  },
]

export function numberAnswer(id: NumberKind | null) {
  return numberAnswers.find((a) => a.id === id)
}
