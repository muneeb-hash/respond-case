import { ArrowUpRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const facts = [
  { label: "Messages you receive", value: "Always free." },
  { label: "Your replies", value: "The first 1,000 a month are free for each number, within 24 hours of the customer's message. After that, Meta charges for each one." },
  { label: "Messages you send first", value: "Paid, and sent from a template. The same goes for replies after 24 hours." },
  { label: "Daily limit", value: "You can write first to 250 people a day. Verifying your business with Meta raises that. It is optional." },
]

/** Meta's prices and limits, one press away instead of on top of the good news. */
export function WhatsAppCosts() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="ghost" size="lg" />}>Costs and limits</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>WhatsApp costs and limits</DialogTitle>
          <DialogDescription>Meta charges for messages, not respond.io.</DialogDescription>
        </DialogHeader>
        <dl data-slot="whatsapp-costs" className="flex flex-col divide-y text-sm">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0">
              <dt className="font-semibold">{f.label}</dt>
              <dd className="leading-relaxed text-muted-foreground">{f.value}</dd>
            </div>
          ))}
        </dl>
        <Button
          variant="outline"
          className="self-start"
          nativeButton={false}
          render={<a href="https://respond.io/help/whatsapp/whatsapp-cloud-api" target="_blank" rel="noopener noreferrer" />}
        >
          Read more in the help centre
          <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </DialogContent>
    </Dialog>
  )
}
