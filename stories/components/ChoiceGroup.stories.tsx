import { useState } from "react"
import { expect, fn } from "storybook/test"

import { ChannelIcon } from "@/components/brand-icons"
import { ChoiceGroup } from "@/components/choice-group"
import { catalog } from "@/lib/channel-catalog"
import { companySizes, industries, reasons } from "@/lib/onboarding"
import { cleanCode } from "../../.storybook/clean-code"
import preview from "../../.storybook/preview"

const channelOptions = catalog.map((c) => ({ value: c.id as string, label: c.name, icon: <ChannelIcon brand={c.id} size="sm" /> }))

/** The stories share one wrapper that remembers the answer. In a real screen that is a line of state. */
function withOwnState(code: string, { args }: { args: { value?: string[] } }) {
  const plain = code
    .replace("(args) =>", "() =>")
    .replace("useState(args.value)", `useState<string[]>(${JSON.stringify(args.value ?? [])})`)
    .replace(/onValueChange=\{\(v\) => \{[\s\S]*?\n\s*\}\}/, "onValueChange={setValue}")
  return `import { useState } from 'react'\n${cleanCode(plain)}`
}

const meta = preview.meta({
  component: ChoiceGroup,
  args: {
    legend: "What do you do?",
    options: industries.map((i) => ({ value: i.id as string, label: i.label })),
    value: [],
    onValueChange: fn(),
  },
  parameters: { docs: { source: { transform: withOwnState }, description: { component: "Tappable answers to one question. Native radios or checkboxes underneath, so arrow keys, Space and screen readers work as expected." } } },
  decorators: [(Story) => <div className="max-w-xl"><Story /></div>],
  render: function Render(args) {
    const [value, setValue] = useState(args.value)
    return (
      <ChoiceGroup
        {...args}
        value={value}
        onValueChange={(v) => {
          setValue(v)
          args.onValueChange(v)
        }}
      />
    )
  },
})

export const NothingPicked = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Education" }))
    await expect(canvas.getByRole("radio", { name: "Education" })).toBeChecked()
    await expect(args.onValueChange).toHaveBeenCalledWith(["education"])
  },
})
export const Skipped = meta.story({ args: { invalid: true } })
export const WithError = meta.story({
  args: { error: "Choose what you do." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("group", { name: "What do you do?" })).toHaveAccessibleDescription("Choose what you do.")
  },
})
export const Disabled = meta.story({
  args: { disabled: true, value: ["retail"] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("radio", { name: "Education" })).toBeDisabled()
  },
})
export const OnePicked = meta.story({ args: { value: ["retail"] } })
export const WithHints = meta.story({
  args: { legend: "Who can reply?", options: [{ value: "me", label: "Just me", hint: "You can invite people later" }, { value: "team", label: "My team", hint: "Everyone replies from one Inbox" }], value: ["team"] },
})
export const ShortAnswers = meta.story({ args: { legend: "How many people work there?", columns: 3, options: companySizes.map((s) => ({ value: s, label: s })), value: ["1-10"] } })
export const PickAllThatFit = meta.story({
  args: { legend: "Why do you chat with customers? Pick all that fit.", multiple: true, options: reasons.map((r) => ({ value: r.id as string, label: r.label })), value: ["support", "quotes"] },
})
export const Several = meta.story({ args: { legend: "Where do customers message you?", options: channelOptions, multiple: true, max: 3, columns: 3, value: ["whatsapp"] } })
export const LimitReached = meta.story({
  args: { legend: "Where do customers message you?", options: channelOptions, multiple: true, max: 3, columns: 3, value: ["whatsapp", "instagram", "tiktok"] },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Telegram" })).toBeDisabled()
    await userEvent.click(canvas.getByRole("checkbox", { name: "TikTok" }))
    await expect(canvas.getByRole("checkbox", { name: "Telegram" })).toBeEnabled()
  },
})
export const HiddenLegend = meta.story({ args: { hideLegend: true } })
export const Mobile = meta.story({ args: { options: channelOptions, multiple: true, columns: 3, value: ["whatsapp"] }, globals: { viewport: { value: "mobile", isRotated: false } } })
