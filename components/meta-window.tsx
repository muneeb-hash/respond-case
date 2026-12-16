"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export interface MetaWindowProps {
  open: boolean
  /** The screens Meta shows, in order. */
  screens: string[]
  onFinish: () => void
  /** Closed early, with the screen that was showing, counted from 0. */
  onStop: (screen: number) => void
}

/**
 * Prototype only. The real product opens Meta's own window here. This says so
 * plainly instead of copying Meta's login, and lets a reviewer pick the ending.
 */
export function MetaWindow({ open, screens, onFinish, onStop }: MetaWindowProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onStop(0)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Meta&apos;s own window opens here</DialogTitle>
          <DialogDescription>This prototype does not log in to Meta. Choose how it should end.</DialogDescription>
        </DialogHeader>
        <ol className="flex list-decimal flex-col gap-2 rounded-surface bg-muted py-4 pr-4 pl-9 text-sm">
          {screens.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button onClick={onFinish}>Finish all {screens.length}</Button>
          <Button variant="outline" onClick={() => onStop(2)}>Close it at screen 3</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
