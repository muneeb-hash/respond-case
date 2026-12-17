import { expect, fn } from "storybook/test"

import { InviteForm, PathCard } from "@/components/path-card"
import { Button } from "@/components/ui/button"
import preview from "../../.storybook/preview"

const invite = fn()
const skip = fn()

const meta = preview.meta({
  component: PathCard,
  args: { id: "agent", title: "Someone is waiting. Who answers?", description: "Create an AI Agent to answer every new chat first. It asks you when it is unsure." },
  parameters: { docs: { description: { component: "The next decision, asked inside the conversation it is about. Every question has the same size, so the chat above does not jump." } } },
  decorators: [(Story) => <div className="max-w-2xl"><Story /></div>],
  beforeEach: () => { invite.mockClear(); skip.mockClear() },
})

export const TwoAnswers = meta.story({
  args: { children: <><Button>Create your AI Agent</Button><Button variant="ghost">I will answer myself</Button></> },
})
export const Working = meta.story({ args: { id: "replying", title: "Support Agent is replying", description: "It now answers every new chat first. You can step in at any time." } })
const inviting = { id: "teammate", title: "Who helps when Support Agent needs a person?", description: "Invite a teammate. They see the whole chat, so the customer never has to repeat anything.", children: <InviteForm onInvite={invite} onSkip={skip} /> }
export const Invite = meta.story({
  args: inviting,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText("Work email"), "dana@tideandclay.co")
    await userEvent.click(canvas.getByRole("button", { name: "Send invite" }))
    await expect(invite).toHaveBeenCalledWith("dana@tideandclay.co")
  },
})
export const InviteWithWrongEmail = meta.story({
  args: inviting,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const card = canvasElement.querySelector("[data-slot=path-card]")!
    const before = card.getBoundingClientRect().height
    await userEvent.type(canvas.getByLabelText("Work email"), "dana")
    await userEvent.click(canvas.getByRole("button", { name: "Send invite" }))
    await expect(canvas.getByText("Add a full email address.")).toBeVisible()
    await expect(invite).not.toHaveBeenCalled()
    await expect(card.getBoundingClientRect().height).toBe(before)
  },
})
export const Mobile = meta.story({ args: inviting, globals: { viewport: { value: "mobile", isRotated: false } } })
