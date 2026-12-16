import { Artwork } from "@/components/artwork"
import { ChannelPhone } from "@/components/channel-phone"
import { SetupPanel } from "@/components/setup-panel"
import { StatusLine } from "@/components/status-line"
import { MetaConnectStep } from "@/components/step-forms"
import { StepPanel } from "@/components/step-panel"
import { fn } from "storybook/test"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: SetupPanel,
  tags: ["autodocs"],
  args: {
    children: (
      <StepPanel step={{ id: "meta", title: "Connect with Meta", description: "WhatsApp belongs to Meta, so the login and your number are handled in their window. This page waits for you.", status: "in-progress", external: true, externalWith: "Meta" }}>
        <MetaConnectStep screens={["Log in with Facebook", "Choose your business", "Add your number and its code", "Allow respond.io to connect"]} openLabel="Continue in Meta" onOpen={fn()} />
      </StepPanel>
    ),
    aside: (
      <>
        <Artwork tone="whatsapp" still className="rounded-none" />
        <ChannelPhone channel="whatsapp" businessName="Tide & Clay" messages={[{ id: "1", from: "customer", text: "Hi, are you open on Saturday?" }]} typing className="relative w-52" />
      </>
    ),
  },
  parameters: { docs: { description: { component: "The frame around channel setup. One size for every step: task, main button on the bottom edge, an optional status line, and a picture of the result." } } },
})

export const Default = meta.story()
export const WithStatusLine = meta.story({ args: { status: <StatusLine tone="success" message="Your bot is linked." /> } })
export const NoPicture = meta.story({ args: { aside: undefined } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
