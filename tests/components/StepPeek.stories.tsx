import { StepPeek } from "@/components/step-peek"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: StepPeek,
  args: { moment: "connect" },
  parameters: { docs: { description: { component: "A small picture of what one setup step gives you. Decorative, and shown only inside the open step." } } },
})

export const Connect = meta.story()
export const ConnectTelegram = meta.story({ args: { channel: "telegram" } })
export const FirstMessage = meta.story({ args: { moment: "first-message" } })
export const Agent = meta.story({ name: "AI Agent", args: { moment: "agent" } })
export const Teammate = meta.story({ args: { moment: "teammate" } })
