import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export interface Prerequisite {
  id: string
  label: string
  hint?: string
}

/**
 * What to have to hand before step one. Plain information with nothing to tick:
 * the steps above are the only thing that fills in.
 */
export function Prerequisites({ items, onStart, startLabel = "Start setup" }: { items: Prerequisite[]; onStart?: () => void; startLabel?: string }) {
  return (
    <div data-slot="prerequisites" className="flex flex-1 flex-col gap-6">
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 sm:gap-y-6">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col gap-0.5">
            <dt className="text-sm leading-6 font-medium">{item.label}</dt>
            {item.hint && <dd className="text-sm text-muted-foreground">{item.hint}</dd>}
          </div>
        ))}
      </dl>
      <Button size="lg" onClick={onStart} className="mt-auto self-stretch sm:self-start">
        {startLabel}
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  )
}
