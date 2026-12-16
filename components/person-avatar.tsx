import { ChannelIcon, type Brand } from "@/components/brand-icons"
import { cn } from "@/lib/utils"

export type PersonId = "sofia" | "marcus" | "aisha" | "kenji" | "camila" | "you"

type Hair = "long" | "short" | "bun" | "curly" | "scarf" | "bob"

const people: Record<PersonId, { skin: number; hair: number; wash: number; style: Hair; top: string; beard?: boolean; glasses?: boolean }> = {
  sofia: { skin: 1, hair: 2, wash: 2, style: "long", top: "var(--art-blue)" },
  marcus: { skin: 4, hair: 1, wash: 1, style: "short", top: "var(--art-coral)", beard: true },
  aisha: { skin: 2, hair: 4, wash: 3, style: "scarf", top: "var(--art-base)" },
  kenji: { skin: 1, hair: 1, wash: 4, style: "short", top: "var(--chat-whatsapp)", glasses: true },
  camila: { skin: 3, hair: 1, wash: 2, style: "curly", top: "var(--art-sky)" },
  you: { skin: 2, hair: 2, wash: 1, style: "bob", top: "var(--primary)" },
}

function HairBack({ style, color }: { style: Hair; color: string }) {
  if (style === "long") return <path d="M12 22c0-10 5-14 12-14s12 4 12 14v16H12z" fill={color} />
  if (style === "bob") return <path d="M12.5 22c0-9.500 5-13.500 11.500-13.500S35.500 12.500 35.500 22v7.500c0 2-1.500 3-3 3h-17c-1.500 0-3-1-3-3z" fill={color} />
  if (style === "curly")
    return (
      <g fill={color}>
        {[[14, 20, 5.5], [17, 13.5, 5.5], [24, 10.5, 6], [31, 13.5, 5.5], [34, 20, 5.5], [13.5, 26, 4.5], [34.5, 26, 4.5]].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
    )
  if (style === "bun") return <circle cx="24" cy="8.500" r="4.500" fill={color} />
  if (style === "scarf") return <path d="M11 24c0-11 6-16 13-16s13 5 13 16c0 8-2 13-5 16H16c-3-3-5-8-5-16z" fill={color} />
  return null
}

function HairFront({ style, color }: { style: Hair; color: string }) {
  if (style === "curly") return <path d="M16 20c1-5 4-7 8-7s7 2 8 7c-3-1-5-3-6-4-2 2-6 4-10 4z" fill={color} />
  if (style === "scarf") return <path d="M15.500 22c0-6 3.500-9.500 8.500-9.500s8.500 3.500 8.500 9.500c-1.500-4-4.500-6-8.500-6s-7 2-8.500 6z" fill={color} />
  if (style === "short") return <path d="M15 21c-1-8 4-12 9.500-12 6 0 9.500 4.500 8.500 12-1-3-2-4.500-3.500-5.500-3 1-8 1-11 0C16.500 16.500 15.500 18 15 21z" fill={color} />
  return <path d="M15 22c0-7 4-11 9-11s9 4 9 11c-2-2-3.500-4-4.500-6.500C25 19 20 21 15 22z" fill={color} />
}

const sizes = { sm: "size-8", md: "size-10", lg: "size-16" }

/** Illustrated customer portraits, drawn from tokens. The channel badge shows where they write from. */
export function PersonAvatar({
  person,
  channel,
  size = "md",
  className,
}: {
  person: PersonId
  channel?: Brand
  size?: keyof typeof sizes
  className?: string
}) {
  const p = people[person]
  const skin = `var(--skin-${p.skin})`
  const hair = `var(--hair-${p.hair})`
  return (
    <span data-slot="person-avatar" className={cn("relative inline-block shrink-0", sizes[size], className)}>
      <svg viewBox="0 0 48 48" aria-hidden className="size-full rounded-pill" style={{ background: `var(--wash-${p.wash})` }}>
        <HairBack style={p.style} color={hair} />
        <path d="M8 50c0-10 7-14.500 16-14.500S40 40 40 50z" fill={p.top} />
        <path d="M20 28h8v7.500c0 2.500-1.800 4-4 4s-4-1.500-4-4z" fill={skin} />
        <path d="M20 30.500c2.500 2 5.500 2 8 0v2.500c-2.500 2-5.500 2-8 0z" fill="var(--hair-1)" opacity="0.12" />
        <ellipse cx="24" cy="22.500" rx="8" ry="9.500" fill={skin} />
        {p.beard && <path d="M16.200 23c.4 6 3.500 9.800 7.800 9.800s7.400-3.800 7.800-9.800c-1.500 2.500-3 3.600-4.800 3.600-1 0-2-.5-3-.5s-2 .5-3 .5c-1.800 0-3.300-1.100-4.800-3.600z" fill={hair} />}
        <HairFront style={p.style} color={hair} />
        <circle cx="20.800" cy="22.500" r="1.050" fill="var(--hair-1)" />
        <circle cx="27.200" cy="22.500" r="1.050" fill="var(--hair-1)" />
        {p.glasses && (
          <g fill="none" stroke="var(--hair-1)" strokeWidth="0.900">
            <circle cx="20.600" cy="22.500" r="2.900" />
            <circle cx="27.400" cy="22.500" r="2.900" />
            <path d="M23.500 22.500h1" />
          </g>
        )}
        <path d="M21.500 27.300c1.500 1.300 3.500 1.300 5 0" fill="none" stroke={p.beard ? "var(--skin-1)" : "var(--hair-1)"} strokeWidth="1.100" strokeLinecap="round" />
      </svg>
      {channel && (
        <ChannelIcon brand={channel} size="xs" className="absolute -right-1 -bottom-1 box-content border-2 border-card" />
      )}
    </span>
  )
}

/** The AI Agent's face: a speech mark with light in it. */
export function AgentAvatar({ size = "md", className }: { size?: keyof typeof sizes; className?: string }) {
  return (
    <span
      data-slot="agent-avatar"
      className={cn("relative grid shrink-0 place-items-center overflow-hidden rounded-pill", sizes[size], className)}
      style={{
        background:
          "radial-gradient(circle at 30% 110%, var(--art-coral), transparent 55%), radial-gradient(circle at 95% 85%, var(--art-peach), transparent 50%), linear-gradient(var(--art-base), var(--art-blue))",
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-[58%] text-chat-surface" fill="currentColor">
        <path d="M12 4C7 4 3.500 7 3.500 11c0 2.200 1.100 4.100 2.900 5.400L6 20l3.700-2.200c.7.100 1.500.2 2.300.2 5 0 8.500-3 8.500-7S17 4 12 4z" />
        <circle cx="9" cy="11" r="1.200" fill="var(--art-base)" />
        <circle cx="15" cy="11" r="1.200" fill="var(--art-base)" />
      </svg>
    </span>
  )
}
