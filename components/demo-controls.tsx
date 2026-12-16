"use client"

import { SlidersHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

export interface DemoControl {
  label: string
  onClick: () => void
  disabled?: boolean
}

/** For reviewers: triggers things that happen outside the product, such as a customer writing in. Not part of the product. */
export function DemoControls({ controls, className }: { controls: DemoControl[]; className?: string }) {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" size="sm" className={className} />}>
        <SlidersHorizontalIcon data-icon="inline-start" />
        <span className="max-sm:sr-only">Prototype</span>
      </PopoverTrigger>
      <PopoverContent align="end" data-slot="demo-controls">
        <PopoverHeader>
          <PopoverTitle>Prototype controls</PopoverTitle>
          <PopoverDescription>Trigger things that happen outside respond.io.</PopoverDescription>
        </PopoverHeader>
        <div className="flex flex-col gap-1">
          {controls.map((c) => (
            <Button key={c.label} variant="ghost" size="sm" className="justify-start" disabled={c.disabled} onClick={c.onClick}>
              {c.label}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
