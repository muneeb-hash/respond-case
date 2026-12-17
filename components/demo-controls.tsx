"use client"

import { SlidersHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export interface DemoControl {
  label: string
  onClick: () => void
  disabled?: boolean
}

/**
 * For reviewers: triggers things that happen outside the product, such as a customer
 * writing in. The dashed outline sets it apart from the product's own buttons.
 */
export function DemoControls({ controls, className }: { controls: DemoControl[]; className?: string }) {
  return (
    <Popover>
      <PopoverTrigger
        aria-label="Prototype controls"
        render={<Button variant="outline" className={cn("border-dashed bg-transparent text-muted-foreground shadow-none max-md:size-10 max-md:border-transparent", className)} />}
      >
        <SlidersHorizontalIcon data-icon="inline-start" />
        <span className="max-md:hidden">Prototype</span>
      </PopoverTrigger>
      <PopoverContent align="end" data-slot="demo-controls">
        <PopoverHeader>
          <PopoverTitle>Prototype controls</PopoverTitle>
          <PopoverDescription>Trigger things that happen outside respond.io.</PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-col gap-1">
          {controls.map((c) => (
            <Button key={c.label} variant="ghost" className="justify-start" disabled={c.disabled} onClick={c.onClick}>
              {c.label}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
