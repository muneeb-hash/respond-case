import { UserRoundIcon } from "lucide-react"

import { ChannelIcon, type Brand } from "@/components/brand-icons"
import { cn } from "@/lib/utils"

const sizes = { xs: "size-4 text-mock", sm: "size-6 text-mock", md: "size-8 text-xs", lg: "size-10 text-sm" }

const tints = 5

/** Two letters: "Sofia Reyes" is SR, "Tide & Clay" is TC, "Cher" is CH. One for names not in Latin letters. A phone number has none. */
export function initials(name: string) {
  const words = name.match(/\p{L}+/gu) ?? []
  if (words[0] && !/\p{Script=Latin}/u.test(words[0])) return words[0][0]
  const last = words.length > 1 ? words[words.length - 1][0] : (words[0]?.[1] ?? "")
  return ((words[0]?.[0] ?? "") + last).toUpperCase()
}

/** The same name always gets the same colour. */
function tintOf(name: string) {
  let sum = 0
  for (const c of name) sum = (sum * 31 + c.codePointAt(0)!) % 9973
  return (sum % tints) + 1
}

/** A person as initials on a quiet colour. The channel badge shows where they write from. */
export function PersonAvatar({
  name,
  channel,
  size = "md",
  className,
}: {
  name: string
  channel?: Brand
  size?: keyof typeof sizes
  className?: string
}) {
  const tint = tintOf(name)
  const letters = initials(name)
  return (
    <span data-slot="person-avatar" className={cn("relative block shrink-0", sizes[size], className)}>
      <span
        aria-hidden
        className="grid size-full place-items-center rounded-pill leading-none font-semibold"
        style={{ background: `var(--tint-${tint})`, color: `var(--tint-${tint}-text)` }}
      >
        {letters ? (size === "xs" ? letters[0] : letters) : <UserRoundIcon className="size-1/2" />}
      </span>
      {channel && <ChannelIcon brand={channel} size="xs" className="absolute -right-1 -bottom-1 box-content size-3.5 border-2 border-card [&_svg]:size-2" />}
    </span>
  )
}

const agentSizes = { sm: "size-6", md: "size-8", lg: "size-10" }

/** The AI Agent's mark: one flat shape, so it never competes with people or channels. */
export function AgentAvatar({ size = "md", className }: { size?: keyof typeof agentSizes; className?: string }) {
  return (
    <span
      data-slot="agent-avatar"
      className={cn("grid shrink-0 place-items-center rounded-pill bg-foreground text-background", agentSizes[size], className)}
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-[56%]" fill="currentColor">
        <path d="M12 2.500c.6 5.100 3.400 8.400 9.500 9.500-6.100 1.100-8.900 4.400-9.500 9.500-.6-5.100-3.400-8.400-9.500-9.500 6.100-1.100 8.900-4.400 9.500-9.500z" />
      </svg>
    </span>
  )
}

/** Ava, respond.io's own helper. The brand's blue and a face, so it is never mistaken for an agent you made. */
export function HelperAvatar({ size = "md", className }: { size?: keyof typeof agentSizes; className?: string }) {
  return (
    <span
      data-slot="helper-avatar"
      className={cn("grid shrink-0 place-items-center rounded-pill bg-primary text-primary-foreground", agentSizes[size], className)}
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-[60%]" fill="currentColor">
        <rect x="6" y="7.500" width="4" height="9" rx="2" />
        <rect x="14" y="7.500" width="4" height="9" rx="2" />
      </svg>
    </span>
  )
}
