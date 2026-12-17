"use client"

import { ArrowRightIcon } from "lucide-react"

import { QrCode } from "@/components/qr-code"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export interface TryItDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** What the code holds. */
  qrValue: string
  /** The test message arrived. */
  onArrive: () => void
}

/**
 * The result before the work: write to a shared test number and watch the
 * message land in your own Inbox, with nothing connected yet.
 */
export function TryItDialog({ open, onOpenChange, qrValue, onArrive }: TryItDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Be your own first customer</DialogTitle>
          <DialogDescription>Nothing to connect yet. Write to our test number and watch it land in your Inbox.</DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-6">
          <QrCode value={qrValue} label="Code that opens a chat with the test number" className="w-36 shrink-0" />
          <ol className="flex flex-col gap-2.5 text-sm">
            <li>1. Scan with your phone camera.</li>
            <li>2. WhatsApp opens with a message ready.</li>
            <li>3. Press send. This window does the rest.</li>
          </ol>
        </div>
        <Button size="lg" className="sm:self-start" onClick={onArrive}>
          Prototype: pretend I sent it
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </DialogContent>
    </Dialog>
  )
}
