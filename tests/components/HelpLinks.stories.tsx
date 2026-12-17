import { expect } from "storybook/test"

import { HelpLinks } from "@/components/help-links"
import { VideoGuide } from "@/components/video-guide"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: HelpLinks,
  args: {
    guideHref: "#guide",
    supportHref: "#support",
    video: <VideoGuide channel="whatsapp" title="How to connect WhatsApp to respond.io" embedUrl="about:blank" watchUrl="#video" />,
  },
  parameters: { docs: { description: { component: "The video, the guide and a person, in one short list beside the task. Ava is the round button on every screen. Nothing is hidden in a menu, and nothing competes with the main button." } } },
})

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Watch the video" })).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Read the guide" })).toHaveAttribute("href", "#guide")
    await expect(canvas.getByRole("button", { name: "Talk to support" })).toHaveAttribute("href", "#support")
  },
})
export const WithoutVideo = meta.story({ args: { video: undefined } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
