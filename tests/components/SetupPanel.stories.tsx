import { HelpLinks } from "@/components/help-links"
import { Prerequisites } from "@/components/prerequisites"
import { SetupPanel } from "@/components/setup-panel"
import { StatusLine } from "@/components/status-line"
import { MetaConnectStep } from "@/components/step-forms"
import { StepPanel } from "@/components/step-panel"
import { channels } from "@/lib/channels"
import { fn } from "storybook/test"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: SetupPanel,
  args: {
    children: (
      <StepPanel step={{ id: "meta", title: "Connect with Meta", description: "WhatsApp belongs to Meta, so the login and your number are handled in their window. This page waits for you.", status: "in-progress", external: true, externalWith: "Meta" }}>
        <MetaConnectStep screens={["Log in with Facebook", "Choose your business", "Add your number and its code", "Allow respond.io to connect"]} openLabel="Continue in Meta" onOpen={fn()} />
      </StepPanel>
    ),
    aside: (
      <>
        <Prerequisites items={channels.whatsapp.prerequisites} />
        <HelpLinks guideHref="#guide" supportHref="#support" />
      </>
    ),
  },
  parameters: { docs: { description: { component: "The frame around channel setup. The task sits in a card that keeps one size for every step, with an optional status line. Beside it: what to have ready, and help." } } },
})

export const Default = meta.story()
export const WithStatusLine = meta.story({ args: { status: <StatusLine tone="success" message="Your bot is linked." /> } })
export const TaskOnly = meta.story({ args: { aside: undefined } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
