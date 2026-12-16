import { expect, fn } from "storybook/test"

import { OutsideStep } from "@/components/step-forms"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: OutsideStep,
  tags: ["autodocs"],
  args: {
    place: "Telegram",
    tasks: ["Send /newbot to BotFather", "Choose a name and a username", "Copy the token it replies with"],
    openLabel: "Open BotFather",
    onOpen: fn(),
    onDone: fn(),
  },
  parameters: { docs: { description: { component: "A step in someone else's product. Lists what happens there before you leave, and gives a manual way to finish because we cannot detect it." } } },
})

export const BeforeLeaving = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open BotFather" }))
    await expect(args.onOpen).toHaveBeenCalled()
    await expect(args.onDone).not.toHaveBeenCalled()
  },
})
export const CameBack = meta.story({ args: { opened: true } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
