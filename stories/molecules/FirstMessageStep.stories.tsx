import { expect, fn } from "storybook/test"

import { FirstMessageStep } from "@/components/step-forms"
import { WhatsAppCosts } from "@/components/whatsapp-costs"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: FirstMessageStep,
  tags: ["autodocs"],
  args: { link: "wa.me/60123456789", qrValue: "Sample code", hint: "A number cannot message itself, so use another one.", onOpenInbox: fn() },
  parameters: { docs: { description: { component: "Shown once a channel is live: scan, write, and watch the message arrive. Phones get the link only, because a phone cannot scan its own screen." } } },
  decorators: [(Story) => <div className="flex min-h-72 max-w-xl flex-col"><Story /></div>],
})

export const WhatsApp = meta.story({
  args: { children: <WhatsAppCosts /> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Copy link" }))
    await expect(canvas.getByRole("button", { name: "Copied" })).toBeVisible()
  },
})
export const Telegram = meta.story({ args: { link: "t.me/your_first_bot", hint: undefined } })
export const Mobile = meta.story({ args: { children: <WhatsAppCosts /> }, globals: { viewport: { value: "mobile", isRotated: false } } })
