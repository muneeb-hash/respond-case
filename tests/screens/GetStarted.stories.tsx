import { expect, screen, waitFor } from "storybook/test"

import { GetStartedScreen } from "@/screens/get-started"
import preview from "../../.storybook/preview"
import { draft, messageIn, published, screenParams, seed, Shell, whatsappStates, wholePath } from "./seed"

const meta = preview.meta({ component: GetStartedScreen, parameters: screenParams("/get-started"), decorators: [(Story) => <Shell><Story /></Shell>] })
const mobile = { viewport: { value: "mobile", isRotated: false } }

/** Signing up is not progress: the count starts at zero. */
export const FirstVisit = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Connect WhatsApp" })).toBeVisible()
    await expect(canvas.getByRole("link", { name: /Get started 0\/4/ })).toHaveAttribute("href", "/get-started")
    await expect(canvas.getByRole("button", { name: "Use another channel" })).toBeVisible()
    // The whole story is in view, and only its first step asks for anything.
    await expect(canvas.getByText("Create your AI Agent")).toBeVisible()
    await expect(canvas.getByText("Invite a teammate")).toBeVisible()
    await expect(canvas.queryByRole("button", { name: "Open Inbox" })).toBeNull()
  },
})
export const TryTheTestNumber = meta.story({
  beforeEach: () => seed(),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Try it with our test number" }))
    const dialog = await screen.findByRole("dialog", { name: "Be your own first customer" })
    await waitFor(() => expect(dialog).toBeVisible())
  },
})
/** Trying it is welcome, and it does not move the count. */
export const TestMessageDoesNotCount = meta.story({
  beforeEach: () => seed({ testMessage: true }),
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Your test message is in the Inbox.")).toBeVisible()
    await expect(canvas.getByRole("link", { name: /Get started 0\/4/ })).toBeVisible()
  },
})
export const SetupStarted = meta.story({
  beforeEach: () => seed(whatsappStates.atMeta),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Continue" })).toBeVisible()
    await expect(canvas.getByText(/2 of 4 steps done/)).toBeVisible()
  },
})
export const ChannelConnected = meta.story({
  beforeEach: () => seed(whatsappStates.connected),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("button", { name: "Open Inbox" })).toBeVisible()
    await expect(canvas.queryByRole("button", { name: "Try it with our test number" })).toBeNull()
  },
})
/** An agent with no channel has nobody to answer, so it waits and does not count. */
export const AgentBeforeAChannel = meta.story({
  beforeEach: () => seed({ ...draft, replies: "agent" }),
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Support Agent is ready and starts with your first message.")).toBeVisible()
    await expect(canvas.getByRole("link", { name: /Get started 0\/4/ })).toBeVisible()
  },
})
/** The first message is not the end: next is who answers it. */
export const MessageIn = meta.story({
  beforeEach: () => seed(messageIn),
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("heading", { name: "You are live, Maya" })).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Create your AI Agent" })).toBeVisible()
  },
})
export const AgentSkipped = meta.story({
  beforeEach: () => seed(messageIn),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Skip for now" }))
    await expect(await canvas.findByLabelText("Work email")).toBeVisible()
    // It stays one press away.
    await expect(canvas.getByRole("button", { name: "Create your AI Agent" })).toBeVisible()
  },
})
/** The last step happens right here. */
export const InvitesATeammate = meta.story({
  beforeEach: () => seed({ ...published, agentAnswered: true }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(await canvas.findByLabelText("Work email"), "dana@tideandclay.co")
    await userEvent.click(canvas.getByRole("button", { name: "Send invite" }))
    await expect(await canvas.findByRole("heading", { name: "All set, Maya" })).toBeVisible()
    await expect(canvas.getByText("Invited dana@tideandclay.co")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Go to Home" }))
    await waitFor(() => expect(canvas.queryByRole("link", { name: /Get started/ })).toBeNull())
  },
})
export const WholePath = meta.story({ beforeEach: () => seed(wholePath) })
export const Mobile = meta.story({ beforeEach: () => seed(), globals: mobile })
export const MobileInvite = meta.story({ beforeEach: () => seed(published), globals: mobile })
