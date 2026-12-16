import { expect, screen, waitFor } from "storybook/test"

import { WhatsAppCosts } from "@/components/whatsapp-costs"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: WhatsAppCosts,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "What Meta charges and limits, one press away from the connected screen." } } },
})

export const Closed = meta.story()
export const Open = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Costs and limits" }))
    const dialog = await screen.findByRole("dialog", { name: "WhatsApp costs and limits" })
    await waitFor(() => expect(dialog).toBeVisible())
  },
})
