import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface BackLinkProps {
  /** The name of the place it goes to, e.g. "Channels". Never just "Back". */
  label: string
  /** The page to go to. Leave it out and use `onClick` to go back within a page. */
  href?: string
  onClick?: () => void
  /** Keeps only the arrow on phones, for bars with little room. */
  compact?: boolean
  className?: string
}

/** The quiet way back, at the top of every page that sits below another one. */
export function BackLink({ label, href, onClick, compact, className }: BackLinkProps) {
  const content = (
    <>
      <ArrowLeftIcon data-icon="inline-start" />
      <span className="sr-only">Back to </span>
      <span className={cn(compact && "max-sm:sr-only")}>{label}</span>
    </>
  )
  // The arrow lines up with the text below it, not with the button's edge.
  const style = cn("-ml-2.5 w-fit text-muted-foreground max-sm:min-h-(--target-min)", className)
  return href ? (
    <Button variant="ghost" className={style} nativeButton={false} render={<Link href={href} />}>
      {content}
    </Button>
  ) : (
    <Button variant="ghost" className={style} onClick={onClick}>
      {content}
    </Button>
  )
}
