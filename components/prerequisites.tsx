import { cn } from "@/lib/utils"

export interface Prerequisite {
  id: string
  label: string
  hint?: string
}

/**
 * What to have to hand for the step beside it. Plain information with nothing
 * to tick: the steps at the top are the only thing that fills in.
 */
export function Prerequisites({ items, title = "Have ready", className }: { items: Prerequisite[]; title?: string; className?: string }) {
  return (
    <section data-slot="prerequisites" aria-label={title} className={cn("flex flex-col gap-3 text-sm", className)}>
      <h2 className="font-semibold">{title}</h2>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-0.5 text-pretty">
            <span>{item.label}</span>
            {item.hint && <span className="text-muted-foreground">{item.hint}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}
