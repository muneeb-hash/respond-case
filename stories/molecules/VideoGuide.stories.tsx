import { expect, screen, waitFor } from "storybook/test"

import { VideoGuide } from "@/components/video-guide"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: VideoGuide,
  tags: ["autodocs"],
  // A blank page stands in for the player, so stories never call YouTube.
  args: {
    channel: "whatsapp", title: "How to connect WhatsApp to respond.io", duration: "1:09", embedUrl: "about:blank", watchUrl: "#video",
    note: "Made by respond.io in 2023. Some screens may look different today.",
  },
  parameters: { docs: { description: { component: "An optional video. It opens over the page so setup keeps its place, and the player loads only after the button is pressed. Stories use a blank page instead of the real player." } } },
})

export const WhatsApp = meta.story()
export const Telegram = meta.story({ args: { channel: "telegram", title: "How to connect Telegram to respond.io", duration: "0:42" } })
export const Open = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(document.querySelector("iframe[title^='How to connect']")).toBeNull()
    await userEvent.click(canvas.getByRole("button", { name: /Watch how it works/ }))
    const dialog = await screen.findByRole("dialog", { name: "How to connect WhatsApp to respond.io" })
    await waitFor(() => expect(dialog).toBeVisible())
    await expect(screen.getByTitle("How to connect WhatsApp to respond.io")).toBeVisible()
  },
})
export const ClosesWithEscape = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: /Watch how it works/ })
    await userEvent.click(button)
    await screen.findByRole("dialog")
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
    await waitFor(() => expect(button).toHaveFocus())
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
