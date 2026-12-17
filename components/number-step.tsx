"use client"

import { CircleCheckIcon, TriangleAlertIcon } from "lucide-react"
import { useState } from "react"

import { ChoiceGroup } from "@/components/choice-group"
import { Button } from "@/components/ui/button"
import { numberAnswer, numberAnswers, type NumberKind } from "@/lib/whatsapp-number"
import { cn } from "@/lib/utils"

export interface NumberStepProps {
  /** The answer given earlier, when someone comes back to change it. */
  defaultValue?: NumberKind | null
  onContinue: (kind: NumberKind) => void
  /** The way forward for someone with no number at all. */
  onUseTelegram?: () => void
}

/**
 * One question, four answers. The advice for an answer shows up once it is
 * picked, in space that was kept for it, and the main button always does what
 * the advice recommends.
 */
export function NumberStep({ defaultValue = null, onContinue, onUseTelegram }: NumberStepProps) {
  const [kind, setKind] = useState(defaultValue)
  const [missed, setMissed] = useState(false)
  const answer = numberAnswer(kind)
  const Icon = answer?.caution ? TriangleAlertIcon : CircleCheckIcon

  function pick(next: NumberKind) {
    setKind(next)
    setMissed(false)
  }

  function go() {
    if (!kind) setMissed(true)
    else if (kind === "personal") pick("new")
    else onContinue(kind)
  }

  return (
    <div data-slot="number-step" className="flex flex-1 flex-col gap-4 roomy:gap-6">
      <ChoiceGroup
        legend="Which number will customers write to?"
        hideLegend
        options={numberAnswers.map((a) => ({ value: a.id, label: a.label, hint: a.hint }))}
        value={kind ? [kind] : []}
        onValueChange={([v]) => pick(v)}
        invalid={missed}
      />
      <div aria-live="polite" className="min-h-30 sm:min-h-25">
        {missed && <p className="text-sm text-destructive">Pick the one that fits best.</p>}
        {answer && (
          <div key={answer.id} className="flex animate-settle gap-3">
            <Icon aria-hidden className={cn("mt-0.5 size-4.5 shrink-0", answer.caution ? "text-status-pending" : "text-status-success")} />
            <div className="flex flex-col gap-1.5">
              <p className="font-semibold">{answer.verdict}</p>
              <ul className="flex flex-col gap-1 text-sm text-pretty text-muted-foreground">
                {answer.facts.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>
      <div className="mt-auto flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <Button size="lg" className="sm:min-w-36" onClick={go}>
          {kind === "personal" ? "Use a different number" : kind === "none" ? "Use the test number" : "Continue"}
        </Button>
        {kind === "personal" && (
          <Button size="lg" variant="ghost" onClick={() => onContinue("personal")}>
            Use this one anyway
          </Button>
        )}
        {kind === "none" && onUseTelegram && (
          <Button size="lg" variant="ghost" onClick={onUseTelegram}>
            Connect Telegram instead
          </Button>
        )}
      </div>
    </div>
  )
}
