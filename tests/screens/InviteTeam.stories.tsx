import { expect, fn, mocked } from "storybook/test"

import { InviteTeamScreen } from "@/screens/second-screen/invite-team"
import preview from "../../.storybook/preview"
import { screenParams, seed, Shell, whatsappStates } from "./seed"

const meta = preview.meta({
  component: InviteTeamScreen,
  parameters: screenParams("/team"),
  args: { onSend: fn(async () => {}), onDone: fn(), back: { href: "/get-started", label: "Get started" } },
  beforeEach: () => seed({ ...whatsappStates.connected, firstMessage: true }),
  decorators: [(Story) => <Shell><Story /></Shell>],
})
const first = "Email address"

export const EmptyForm = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Skip for now" }))
    await expect(args.onDone).toHaveBeenCalled()
    await expect(args.onSend).not.toHaveBeenCalled()
  },
})
/** The button is never silently disabled: it goes to the first thing that is missing. */
export const PressedTooEarly = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const send = await canvas.findByRole("button", { name: "Send invites" })
    await userEvent.click(send)
    await expect(canvas.getByLabelText(first)).toHaveFocus()
    await expect(canvas.getByText("Choose what they will do.")).toBeVisible()
    await userEvent.type(canvas.getByLabelText(first), "dana@tideandclay.co")
    await userEvent.click(send)
    await expect(canvas.getByRole("radio", { name: /Reply to customers/ })).toHaveFocus()
    await expect(args.onSend).not.toHaveBeenCalled()
  },
})
export const WrongAddresses = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(await canvas.findByLabelText(first), "dana@")
    await userEvent.type(canvas.getByLabelText(/^Second/), "leo@tideandclay.co")
    await userEvent.type(canvas.getByLabelText(/^Third/), "leo@tideandclay.co{Enter}")
    await expect(canvas.getByLabelText(first)).toHaveAccessibleDescription("Add the full address, like name@company.com.")
    await expect(canvas.getByLabelText(/^Third/)).toHaveAccessibleDescription("This address is already in the list.")
  },
})
export const Sending = meta.story({
  args: { onSend: fn(() => new Promise<void>(() => {})) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(await canvas.findByLabelText(first), "dana@tideandclay.co")
    await userEvent.click(canvas.getByRole("radio", { name: /Reply/ }))
    await userEvent.click(canvas.getByRole("button", { name: "Send invites" }))
    await expect(canvas.getByRole("button", { name: /Sending invites/ })).toBeDisabled()
    await expect(canvas.getByRole("radio", { name: /Manage/ })).toBeDisabled()
  },
})
/** Fails once, keeps what was typed, then works. */
export const FailsThenSends = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    mocked(args.onSend).mockRejectedValueOnce(new Error("offline"))
    await userEvent.type(await canvas.findByLabelText(first), "dana@tideandclay.co")
    await userEvent.click(canvas.getByRole("radio", { name: /Manage/ }))
    await userEvent.click(canvas.getByRole("button", { name: "Send invites" }))
    const retry = await canvas.findByRole("button", { name: "Try again" })
    await expect(retry).toHaveFocus()
    await expect(canvas.getByLabelText(first)).toHaveValue("dana@tideandclay.co")
    await userEvent.click(retry)
    await expect(await canvas.findByRole("heading", { level: 1, name: /on its way/ })).toHaveFocus()
    await expect(args.onSend).toHaveBeenLastCalledWith({ emails: ["dana@tideandclay.co"], role: "manage" })
    await userEvent.click(canvas.getByRole("button", { name: "Go to Inbox" }))
    await expect(args.onDone).toHaveBeenCalled()
  },
})
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
