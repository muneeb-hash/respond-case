import { useState } from "react"
import { expect, fn, screen, waitFor } from "storybook/test"

import { AgentChatPanel } from "@/components/agent-chat-panel"
import { AgentLauncher } from "@/components/agent-launcher"
import type { InboxMessage } from "@/lib/inbox-data"
import preview from "../../.storybook/preview"

const messages: InboxMessage[] = [
  { id: "1", from: "customer", text: "Are you open on Sunday?" },
  { id: "2", from: "agent", text: "We are open Monday to Saturday, 9:00 to 18:00." },
]
const meta = preview.meta({
  component: AgentChatPanel,
  subcomponents: { AgentLauncher },
  tags: ["autodocs"],
  args: { agentName: "Ava", messages: [], starters: ["How much is delivery?", "My order arrived damaged", "Are you open on Sunday?"], onAsk: fn(), onClear: fn(), className: "h-[32rem] w-full max-w-sm rounded-panel shadow-device" },
  parameters: { docs: { description: { component: "The AI Agent test chat. AgentLauncher opens it from a floating button; the AI Agent page shows the same conversation." } } },
})

export const Empty = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "How much is delivery?" }))
    await expect(args.onAsk).toHaveBeenCalledWith("How much is delivery?")
  },
})
export const Conversation = meta.story({ args: { messages } })
export const AgentReplying = meta.story({ args: { messages: messages.slice(0, 1), typing: true } })
export const UnnamedAgent = meta.story({ args: { agentName: "" } })

export const FloatingButton = meta.story({
  render: function Render(args) {
    const [open, setOpen] = useState(false)
    return (
      <div className="flex h-[40rem] items-end justify-end">
        <AgentLauncher agentName="Ava" open={open} onOpenChange={setOpen}>
          <AgentChatPanel {...args} className="h-full" />
        </AgentLauncher>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Chat with Ava" }))
    const box = await screen.findByRole("textbox", { name: "Ask a question" })
    await waitFor(() => expect(box).toBeVisible())
    await waitFor(() => expect(box).toHaveFocus())
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("textbox")).not.toBeInTheDocument())
  },
})
export const FloatingButtonOpen = meta.story({
  render: (args) => (
    <div className="flex h-[40rem] items-end justify-end">
      <AgentLauncher agentName="Ava" open onOpenChange={fn()}>
        <AgentChatPanel {...args} className="h-full" />
      </AgentLauncher>
    </div>
  ),
  args: { messages },
})
