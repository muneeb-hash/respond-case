import { useState } from "react"
import { expect, fn, screen, waitFor } from "storybook/test"

import { ChatPanel } from "@/components/chat-panel"
import { HelpLauncher } from "@/components/help-launcher"
import { AgentAvatar, HelperAvatar } from "@/components/person-avatar"
import type { InboxMessage } from "@/lib/inbox-data"
import preview from "../../.storybook/preview"

const messages: InboxMessage[] = [
  { id: "1", from: "customer", text: "How much is this one?" },
  { id: "2", from: "agent", text: "Happy to help! Which item is it, and is it for you or a gift?" },
  { id: "3", from: "event", text: "Sales Agent marked this customer as Hot lead" },
]
const help = {
  agentName: "Ava",
  avatar: (size: "sm" | "md") => <HelperAvatar size={size} />,
  title: "Ask Ava",
  description: "Help from respond.io",
  prompt: "Stuck on something? Ask me.",
  starters: ["Which number should I use?", "What does an AI Agent do?"],
}

const meta = preview.meta({
  component: ChatPanel,
  subcomponents: { HelpLauncher },
  args: {
    agentName: "Sales Agent", avatar: (size) => <AgentAvatar size={size} />, title: "Try Sales Agent", description: "Customers never see this", prompt: "Ask what a customer would ask.",
    messages: [], starters: ["How much is delivery?", "My order arrived damaged", "Are you open on Sunday?"], onAsk: fn(), onClear: fn(), className: "h-[32rem] w-full max-w-sm rounded-surface shadow-device",
  },
  parameters: { docs: { description: { component: "A private chat with something that answers by itself. Two uses: testing the agent you are creating, and asking Ava, respond.io's helper, from the floating button." } } },
})

export const TestYourAgent = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "How much is delivery?" }))
    await expect(args.onAsk).toHaveBeenCalledWith("How much is delivery?")
  },
})
/** Besides the answer, it shows what the agent did. */
export const Conversation = meta.story({ args: { messages } })
export const Replying = meta.story({ args: { messages: messages.slice(0, 1), typing: true } })
export const AskAva = meta.story({ args: help })
export const AvaAnswers = meta.story({ args: { ...help, messages: [{ id: "1", from: "customer", text: "Which number should I use?" }, { id: "2", from: "agent", text: "A number that is not on WhatsApp yet is easiest." }] } })

export const FloatingButton = meta.story({
  args: { ...help, className: "h-full" },
  render: function Render(args) {
    const [open, setOpen] = useState(false)
    return (
      <div className="flex h-[40rem] items-end justify-end">
        <HelpLauncher open={open} onOpenChange={setOpen}>
          <ChatPanel {...args} />
        </HelpLauncher>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ask Ava for help" }))
    const box = await screen.findByRole("textbox", { name: "Ask a question" })
    await waitFor(() => expect(box).toBeVisible())
    await waitFor(() => expect(box).toHaveFocus())
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("textbox")).not.toBeInTheDocument())
  },
})
