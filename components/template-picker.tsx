"use client"

import { ArrowRightIcon, PlusIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import type { AgentTemplate } from "@/lib/agent"
import { cn } from "@/lib/utils"

export interface TemplatePickerProps {
  templates: AgentTemplate[]
  /** The one that fits best. It comes first and says so. */
  suggested?: string
  onPick: (id: AgentTemplate["id"]) => void
  className?: string
}

const option =
  "group relative rounded-surface border bg-card text-left transition-[border-color,box-shadow] hover:border-ring hover:shadow-raised has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
/** The title is the button, and it covers the whole card. */
const stretched = "text-left text-base font-semibold outline-none after:absolute after:inset-0 after:rounded-surface"

/**
 * Ways to start an AI Agent. Each template shows a short exchange, so people
 * pick by how it talks and not by its name. Starting from scratch is the last,
 * quieter choice.
 */
export function TemplatePicker({ templates, suggested, onPick, className }: TemplatePickerProps) {
  const sorted = [...templates].sort((a, b) => Number(b.id === suggested) - Number(a.id === suggested))
  return (
    <div data-slot="template-picker" className={cn("@container flex flex-col gap-3", className)}>
      <ul className="grid gap-3 @2xl:grid-cols-3">
        {sorted.map((t) => (
          <li key={t.id} className={cn(option, "flex flex-col")}>
            <span className="flex min-h-34 flex-col justify-center gap-2 rounded-t-surface border-b bg-muted p-4 text-sm @max-2xl:min-h-0">
              <span className="max-w-[88%] self-start rounded-xl rounded-bl-sm bg-card px-3 py-1.5 ring-1 ring-border">{t.sample.question}</span>
              <span className="max-w-[88%] self-end rounded-xl rounded-br-sm bg-chat-agent px-3 py-1.5">{t.sample.answer}</span>
            </span>
            <span className="flex flex-1 flex-col gap-1 p-4">
              <span className="flex min-h-5 items-center justify-between gap-2">
                <button type="button" aria-describedby={`template-${t.id}`} onClick={() => onPick(t.id)} className={stretched}>
                  <span className="sr-only">Use </span>
                  {t.name}
                </button>
                {t.id === suggested ? <Badge>Fits you</Badge> : <ArrowRightIcon aria-hidden className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />}
              </span>
              <span id={`template-${t.id}`} className="text-sm text-pretty text-muted-foreground">{t.description}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className={cn(option, "flex min-h-(--target-min) items-center gap-3 px-4 py-3")}>
        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-pill border border-dashed border-input text-muted-foreground">
          <PlusIcon className="size-4" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col leading-snug">
          <button type="button" onClick={() => onPick("scratch")} className={stretched}>
            Start from scratch
          </button>
          <span className="text-sm text-muted-foreground">Write your own instructions.</span>
        </span>
        <ArrowRightIcon aria-hidden className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </div>
    </div>
  )
}
