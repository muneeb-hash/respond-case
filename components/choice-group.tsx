"use client"

import { CheckIcon } from "lucide-react"
import { useId, type ReactNode } from "react"

import { FieldError } from "@/components/ui/field"
import { cn } from "@/lib/utils"

export interface Choice<T extends string = string> {
  value: T
  label: string
  hint?: string
  icon?: ReactNode
}

export interface ChoiceGroupProps<T extends string = string> {
  /** The question. Read out with every option. */
  legend: string
  /** Hide the legend when a heading next to the group already asks the question. */
  hideLegend?: boolean
  options: Choice<T>[]
  value: T[]
  onValueChange: (value: T[]) => void
  multiple?: boolean
  /** Outlines every option, for a question that was skipped. */
  invalid?: boolean
  /** Says what is missing, under the answers, and outlines them. Pass "" while nothing is wrong, so its line is kept free. */
  error?: string
  /** Switches every answer off, e.g. while a form is sending. */
  disabled?: boolean
  /** To move focus here: `document.getElementById(id)?.querySelector("input")?.focus()`. */
  id?: string
  /** With `multiple`: how many can be picked. The rest switch off once it is reached. */
  max?: number
  columns?: 2 | 3
  className?: string
}

/** Big, tappable answers for onboarding questions. One or several. */
export function ChoiceGroup<T extends string>({
  legend,
  hideLegend = false,
  options,
  value,
  onValueChange,
  multiple = false,
  error,
  invalid = Boolean(error),
  disabled = false,
  id,
  max,
  columns = 2,
  className,
}: ChoiceGroupProps<T>) {
  const name = useId()
  const full = multiple && max !== undefined && value.length >= max
  return (
    <fieldset id={id} disabled={disabled} aria-describedby={error ? `${name}-error` : undefined} data-slot="choice-group" className={cn("min-w-0", className)}>
      <legend className={cn(hideLegend ? "sr-only" : "pb-3 text-sm font-medium")}>{legend}</legend>
      <div className={cn("grid", columns === 3 ? "grid-cols-2 gap-2 sm:grid-cols-3" : "gap-2 sm:grid-cols-2 roomy:gap-3")}>
        {options.map((o) => {
          const checked = value.includes(o.value)
          const off = disabled || (full && !checked)
          return (
            <label
              key={o.value}
              className={cn(
                "relative flex min-h-(--target-min) items-center gap-3 rounded-control bg-card px-3 py-2.5 ring-1 roomy:px-4 ring-input transition-[background-color,box-shadow]",
                "has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                invalid && "ring-destructive",
                checked && "bg-primary-subtle ring-2 ring-primary",
                off ? "cursor-not-allowed" : "cursor-pointer",
                !checked && !off && "hover:bg-muted"
              )}
            >
              <input
                type={multiple ? "checkbox" : "radio"}
                name={name}
                value={o.value}
                checked={checked}
                disabled={off}
                onChange={() =>
                  onValueChange(multiple ? (checked ? value.filter((v) => v !== o.value) : [...value, o.value]) : [o.value])
                }
                className="sr-only"
              />
              {o.icon && <span className={cn("grid shrink-0 place-items-center [&>svg]:size-5", off && "opacity-40")}>{o.icon}</span>}
              <span className={cn("flex min-w-0 flex-1 flex-col leading-snug", off && "opacity-50")}>
                <span className="text-sm font-medium">{o.label}</span>
                {o.hint && <span className="text-sm text-muted-foreground">{o.hint}</span>}
              </span>
              {/* Two columns have room to hold the space, so picking never rewraps the label. */}
              {!checked && columns === 2 && <span aria-hidden className="size-5 shrink-0" />}
              {checked && (
                <span aria-hidden className="grid size-5 shrink-0 animate-pop place-items-center rounded-pill bg-primary text-primary-foreground">
                  <CheckIcon className="size-3" strokeWidth={3.5} />
                </span>
              )}
            </label>
          )
        })}
      </div>
      {error !== undefined && <div className="min-h-5 pt-1.5">{error && <FieldError id={`${name}-error`}>{error}</FieldError>}</div>}
    </fieldset>
  )
}
