import { BookOpenIcon, MessageCircleIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface HelpLinksProps {
  /** The written guide for the task on this page. */
  guideHref: string
  /** Where a person answers. */
  supportHref: string
  /** A VideoGuide, when there is one. */
  video?: ReactNode
  className?: string
}

/** The video, the guide and a person, in one short list beside the task. Ava floats on every screen, so is not listed here. */
export function HelpLinks({ guideHref, supportHref, video, className }: HelpLinksProps) {
  return (
    <section aria-label="Help" data-slot="help-links" className={cn("flex flex-col gap-2", className)}>
      <h2 className="text-sm font-semibold">Need help?</h2>
      <div className="-ml-2 flex flex-col items-start gap-1">
        {video}
        <Button variant="ghost" className="text-muted-foreground" nativeButton={false} render={<a href={guideHref} target="_blank" rel="noreferrer" />}>
          <BookOpenIcon data-icon="inline-start" />
          Read the guide
        </Button>
        <Button variant="ghost" className="text-muted-foreground" nativeButton={false} render={<a href={supportHref} target="_blank" rel="noreferrer" />}>
          <MessageCircleIcon data-icon="inline-start" />
          Talk to support
        </Button>
      </div>
    </section>
  )
}
