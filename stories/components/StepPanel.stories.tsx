import { BotTokenForm, OutsideStep } from "@/components/step-forms"
import type { Step } from "@/components/step-list"
import { StepPanel } from "@/components/step-panel"
import { Prerequisites } from "@/components/prerequisites"
import { SetupPanel } from "@/components/setup-panel"
import { Button } from "@/components/ui/button"
import { fn } from "storybook/test"
import preview from "../../.storybook/preview"

const token: Step = { id: "token", title: "Paste your bot token", description: "The token lets respond.io send and receive as your bot.", estimate: "1 min", status: "in-progress" }
const outside: Step = { id: "bot", title: "Create a bot in Telegram", description: "BotFather is Telegram's own bot for making bots. It takes three messages.", estimate: "2 min", status: "in-progress", external: true, externalWith: "Telegram" }
const waiting: Step = { id: "test", title: "Send a broadcast", status: "blocked", blockedReason: "This opens as soon as Meta approves your template. We will email you." }

const meta = preview.meta({
  component: StepPanel,
  args: { step: token, children: <BotTokenForm onSubmit={fn()} /> },
  parameters: { docs: { description: { component: "The one task being worked on. It never lists or ticks steps: StepOverview does that, once, at the top." } } },
  decorators: [(Story) => <div className="flex min-h-96 max-w-2xl flex-col"><Story /></div>],
})

export const WithForm = meta.story()
export const InAnotherProduct = meta.story({
  args: { step: outside, children: <OutsideStep place="Telegram" tasks={["Send /newbot to BotFather", "Choose a name and a username", "Copy the token it replies with"]} openLabel="Open BotFather" onOpen={fn()} onDone={fn()} /> },
})
export const Waiting = meta.story({ args: { step: waiting, children: <Button size="lg" className="mt-auto self-start">Check with Meta</Button> } })
export const TextOnly = meta.story({ args: { children: undefined } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })

/** How it is used on a real screen: SetupPanel is the frame around it. */
export const InSetupPanel = meta.story({
  render: (args) => (
    <SetupPanel aside={<Prerequisites items={[{ id: "account", label: "A Telegram account", hint: "On your phone or desktop." }]} />}>
      <StepPanel {...args} />
    </SetupPanel>
  ),
  decorators: [(Story) => <div className="w-full"><Story /></div>],
})
