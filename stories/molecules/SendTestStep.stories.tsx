import { expect, fn } from "storybook/test"

import { SendTestStep } from "@/components/step-forms"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: SendTestStep, tags: ["autodocs"], args: { onSend: fn() } })

export const Ready = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Send test message" }))
    await expect(args.onSend).toHaveBeenCalled()
  },
})
export const Skippable = meta.story({ args: { onSkip: fn() } })
export const WithPreview = meta.story({ args: { preview: { to: "+60 12 345 6789", text: "Hello from Tide & Clay! This chat is connected and ready." } } })
export const Sending = meta.story({ args: { busy: true, onSkip: fn() } })
export const Mobile = meta.story({ args: { onSkip: fn() }, globals: { viewport: { value: "mobile", isRotated: false } } })
