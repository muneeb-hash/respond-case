import { expect, fn } from "storybook/test"

import { ChatPeek } from "@/components/chat-peek"
import { FirstRunPrompt } from "@/components/first-run-prompt"
import preview from "../../.storybook/preview"

const peek = <ChatPeek channel="whatsapp" question="Hi, are you open on Saturday?" answer="We are, from 9:00 to 18:00." />
const meta = preview.meta({
  component: FirstRunPrompt,
  tags: ["autodocs"],
  args: {
    title: "First, connect WhatsApp",
    description: "Every customer question lands in one Inbox.",
    primaryLabel: "Connect WhatsApp",
    onPrimary: fn(),
    secondaryLabel: "Other channels",
    onSecondary: fn(),
    children: peek,
  },
  parameters: { docs: { description: { component: "The one thing to do next, above the checklist. WhatsApp comes first. It replaces the welcome modal and trial banner that were stacked on one screen." } } },
})

export const New = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Connect WhatsApp" }))
    await expect(args.onPrimary).toHaveBeenCalled()
  },
})
export const SetupInProgress = meta.story({
  args: { title: "Finish connecting WhatsApp", description: "1 of 3 steps done. Your place is saved.", primaryLabel: "Continue", secondaryLabel: undefined },
})
export const Connected = meta.story({ args: { title: "WhatsApp is connected", description: "Send a message from your own phone and watch it land in the Inbox.", primaryLabel: "Open Inbox", secondaryLabel: undefined } })
export const LongTitle = meta.story({ args: { title: "One thing left: meet Bartholomew-Alexander Featherstonehaugh" } })
export const WithoutPicture = meta.story({ args: { children: undefined } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
