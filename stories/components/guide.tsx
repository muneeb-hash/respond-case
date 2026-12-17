import { Markdown } from "@storybook/addon-docs/blocks"

import instructions from "../../docs/components.md?raw"

/**
 * One part of a component's entry in docs/components.md. People read it here and
 * AI tools read the file, so there is one text to keep up to date.
 */
export function Guide({ of, part }: { of: string; part: "purpose" | "props" | "rules" | "example" }) {
  return <Markdown>{read(of, part)}</Markdown>
}

/** The shape of a step, shared by StepList, StepOverview and StepPanel. */
export function StepType() {
  return <Markdown>{between(instructions, "```ts\ntype Step", "```", true)}</Markdown>
}

function read(name: string, part: string) {
  const entry = instructions.split(/\n(?=### |---\n)/).find((s) => s.startsWith(`### ${name}\n`))
  if (!entry) throw new Error(`docs/components.md has no entry for ${name}`)
  const text = {
    purpose: between(entry, "**What it is for.**", "\n| Prop"),
    props: between(entry, "| Prop", "\n\n"),
    rules: between(entry, "**Rules**", "```tsx").replace("**Rules**", ""),
    example: `\`\`\`tsx\n${importLine(entry)}\n\n${between(entry, "```tsx\n", "```", true).replace("```tsx\n", "")}`,
  }[part]
  if (!text?.trim()) throw new Error(`docs/components.md has no ${part} for ${name}`)
  return text
}

function between(text: string, start: string, end: string, includeEnd = false) {
  const from = text.indexOf(start)
  if (from < 0) return ""
  const to = text.indexOf(end, from + start.length)
  return to < 0 ? text.slice(from) : text.slice(from, includeEnd ? to + end.length : to)
}

/** The code at the top of an entry, one import per line. */
function importLine(entry: string) {
  const line = entry.split("\n").find((l) => l.startsWith("`import")) ?? ""
  return [...line.matchAll(/`([^`]+)`/g)].map((m) => m[1]).join("\n")
}
