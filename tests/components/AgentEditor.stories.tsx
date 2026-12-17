import { useState } from "react"
import { expect } from "storybook/test"

import { AgentEditor } from "@/components/agent-editor"
import { newAgent } from "@/lib/agent"
import preview from "../../.storybook/preview"

const sales = newAgent("sales", "Tide & Clay")

const meta = preview.meta({
  component: AgentEditor,
  args: { agent: sales, onChange: () => {} },
  parameters: { docs: { description: { component: "An AI Agent in three questions: how it talks, what it does, what it knows. A template answers all three, so everything is there to change and nothing has to be filled in." } } },
  render: function Render(args) {
    const [agent, setAgent] = useState(args.agent)
    return <div className="max-w-sm"><AgentEditor agent={agent} onChange={(patch) => setAgent((a) => ({ ...a, ...patch }))} /></div>
  },
})

export const HowItTalks = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Formal" }))
    await expect(canvas.getByRole("button", { name: "Formal" })).toHaveAttribute("aria-pressed", "true")
  },
})
export const WhatItDoes = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "What it does" }))
    // The company name is already in: no blanks to find before publishing.
    await expect(await canvas.findByLabelText("Instructions")).toHaveValue(sales.job)
    await userEvent.click(canvas.getByRole("switch", { name: "Close finished chats" }))
    await expect(canvas.getByRole("switch", { name: "Close finished chats" })).toBeChecked()
  },
})
export const WhatItKnows = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "What it knows" }))
    const link = await canvas.findByLabelText("Your website or help pages")
    await userEvent.type(link, "https://tideandclay.co/faq")
    await userEvent.click(canvas.getByRole("button", { name: "Add" }))
    await expect(await canvas.findByText("tideandclay.co/faq")).toBeVisible()
    await expect(link).toHaveValue("")
    await userEvent.click(canvas.getByRole("button", { name: "Remove tideandclay.co/faq" }))
    await expect(canvas.queryByText("tideandclay.co/faq")).toBeNull()
  },
})
export const WrongLink = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "What it knows" }))
    const upload = await canvas.findByRole("button", { name: "Upload a file" })
    const link = canvas.getByLabelText("Your website or help pages")
    // Measured from the field, so scrolling does not count.
    const distance = () => Math.round(upload.getBoundingClientRect().top - link.getBoundingClientRect().top)
    const before = distance()
    await userEvent.type(link, "my shop")
    await userEvent.click(canvas.getByRole("button", { name: "Add" }))
    await expect(canvas.getByText("Add a web address, like yourshop.com.")).toBeVisible()
    await expect(distance()).toBe(before)
  },
})
export const FromScratch = meta.story({ args: { agent: newAgent("scratch", "Tide & Clay") } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
