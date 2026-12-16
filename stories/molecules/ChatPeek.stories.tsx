import { Artwork } from "@/components/artwork"
import { ChatPeek } from "@/components/chat-peek"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: ChatPeek,
  tags: ["autodocs"],
  args: { channel: "whatsapp", question: "Hi, are you open on Saturday?", answer: "We are, from 9:00 to 18:00." },
  decorators: [(Story) => <div className="relative max-w-sm overflow-hidden rounded-panel p-6"><Artwork tone="dawn" still /><div className="relative"><Story /></div></div>],
})

export const Short = meta.story()
export const LongAnswer = meta.story({ args: { channel: "instagram", answer: "We are open Monday to Saturday, 9:00 to 18:00, and on Sunday by appointment." } })
