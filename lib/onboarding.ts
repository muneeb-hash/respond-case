export type IndustryId = "retail" | "food" | "health" | "beauty" | "education" | "travel" | "property" | "other"
export type ReasonId = "checkout" | "appointments" | "quotes" | "classes" | "support" | "payment" | "broadcasts" | "other"

/** The answers to respond.io's three steps after sign-up. The business name lives on the account. */
export interface Profile {
  website: string
  industry: IndustryId | null
  /** Free text behind "Something else" in the industry list. */
  otherIndustry: string
  size: string | null
  customers: string | null
  reasons: ReasonId[]
  /** Free text behind "Something else" in the reasons. */
  otherReason: string
  role: string
  phoneCode: string
  phone: string
  heardFrom: string
  /** The last two are asked during WhatsApp setup, because Meta wants them. */
  legalName: string
  officialAddress: string
}

export const emptyProfile: Profile = {
  website: "", industry: null, otherIndustry: "", size: null, customers: null, reasons: [], otherReason: "", role: "", phoneCode: "+60", phone: "", heardFrom: "", legalName: "", officialAddress: "",
}

/** Same ranges as the live trial. */
export const companySizes = ["1-10", "11-20", "21-50", "51-200", "201-1,000", "More than 1,000"]

/** The live trial shows "Other businesses (B2B)". The other two are assumed. */
export const customerTypes = [
  { id: "b2c", label: "People (B2C)" },
  { id: "b2b", label: "Other businesses (B2B)" },
  { id: "both", label: "Both" },
]

/** "Owner" is in the live trial. The rest are assumed. */
export const roles = ["Owner", "Manager", "Sales", "Marketing", "Customer support", "IT or developer", "Other"]

/** Assumed: the live list was not visible in the screenshots. */
export const sources = ["Search engine", "Social media", "Friend or colleague", "Ad", "Event", "AI assistant", "Other"]

/** The answer sets the example questions in the AI Agent chat. */
export const industries: { id: IndustryId; label: string; starters: string[] }[] = [
  { id: "retail", label: "Shop or online store", starters: ["How much is delivery?", "My order arrived damaged", "Are you open on Sunday?"] },
  { id: "food", label: "Food and drink", starters: ["Can I book a table for two?", "Are you open on Sunday?", "How much is delivery?"] },
  { id: "health", label: "Health and medical", starters: ["Can I book an appointment?", "How much is a check-up?", "Are you open on Saturday?"] },
  { id: "beauty", label: "Beauty and wellness", starters: ["Can I book a haircut?", "How much is a colour?", "Are you open on Sunday?"] },
  { id: "education", label: "Education", starters: ["How much is a course?", "Can I book a trial class?", "Can I speak to a person?"] },
  { id: "travel", label: "Travel and hotels", starters: ["Can I book a room for Friday?", "How much is one night?", "Can I get a refund?"] },
  { id: "property", label: "Property and cars", starters: ["Can I book a viewing?", "What is the price?", "Are you open on Saturday?"] },
  { id: "other", label: "Something else", starters: ["Are you open on Sunday?", "How much does it cost?", "Can I speak to a person?"] },
]

/** Same eight reasons as the live trial, in its order. Each brings a question a customer might ask. */
export const reasons: { id: ReasonId; label: string; question?: string; home: string }[] = [
  { id: "checkout", label: "Help with online checkout", question: "How much is delivery?", home: "Shoppers can ask before they buy, where they already chat." },
  { id: "appointments", label: "Book appointments", question: "Can I book an appointment?", home: "Customers can book with you in chat." },
  { id: "quotes", label: "Send quotes", question: "How much would this cost?", home: "Send your next quote in chat." },
  { id: "classes", label: "Book a free or trial class", question: "Can I book a trial class?", home: "Fill your next trial class from chat." },
  { id: "support", label: "Customer support", question: "My order arrived damaged", home: "Every customer question lands in one Inbox." },
  { id: "payment", label: "Take payments", question: "Can I pay by card?", home: "Customers can ask about a payment where they already chat." },
  { id: "broadcasts", label: "Send messages to many people", question: "Is the sale still on?", home: "Your messages to many people go out through it." },
  { id: "other", label: "Something else", home: "Every message lands in one Inbox." },
]

/** Questions for what the person said they do come first, then their industry fills the rest. */
export function starterQuestions(p: Profile) {
  const fromReasons = reasons.flatMap((r) => (p.reasons.includes(r.id) && r.question ? [r.question] : []))
  const { starters } = industries.find((i) => i.id === p.industry) ?? industries[industries.length - 1]
  return [...new Set([...fromReasons, ...starters])].slice(0, 3)
}
