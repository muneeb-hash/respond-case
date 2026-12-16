import { expect, fn } from "storybook/test"

import { MetaConnectStep } from "@/components/step-forms"
import { TestModeBanner } from "@/components/test-mode-banner"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: MetaConnectStep,
  tags: ["autodocs"],
  args: { screens: ["Log in with Facebook", "Choose your business", "Add your number and its code", "Allow respond.io to connect"], openLabel: "Continue in Meta", onOpen: fn() },
  parameters: { docs: { description: { component: "The step that happens in Meta's own window. It lists what is in there, and marks where someone stopped if they close it early." } } },
  decorators: [(Story) => <div className="flex min-h-72 max-w-xl flex-col"><Story /></div>],
})

export const BeforeOpening = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue in Meta" }))
    await expect(args.onOpen).toHaveBeenCalled()
  },
})
export const ClosedEarly = meta.story({ args: { stoppedAt: 2 } })
export const ClosedEarlyWithOffer = meta.story({
  args: { stoppedAt: 2, children: <TestModeBanner title="Not ready for Meta yet?" description="Your AI Agent works without a channel." actionLabel="Open chat" className="border-t px-0 pt-5 pb-0" /> },
})
export const Connecting = meta.story({ args: { busy: true } })
export const Mobile = meta.story({ args: { stoppedAt: 2 }, globals: { viewport: { value: "mobile", isRotated: false } } })
