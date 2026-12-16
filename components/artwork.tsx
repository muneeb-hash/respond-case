import { cn } from "@/lib/utils"

export type ArtworkTone = "dawn" | "horizon" | "whatsapp" | "telegram" | "mist"

/**
 * The brand artwork: soft light over a horizon, built from tokens, so it needs
 * no image files and follows the palette. Decorative only.
 */
const layers: Record<ArtworkTone, { base: string; blobs: [string, string][] }> = {
  dawn: {
    base: "var(--art-blue)",
    blobs: [
      ["var(--art-base)", "-top-[35%] -left-[20%] h-[85%] w-[100%]"],
      ["var(--art-deep)", "-top-[40%] right-[-25%] h-[70%] w-[80%]"],
      ["var(--art-sky)", "top-[38%] -left-[25%] h-[50%] w-[95%]"],
      ["var(--art-peach)", "top-[62%] left-[10%] h-[50%] w-[110%]"],
      ["var(--art-coral)", "top-[86%] -left-[15%] h-[45%] w-[130%]"],
    ],
  },
  horizon: {
    base: "var(--art-base)",
    blobs: [
      ["var(--art-deep)", "-top-[60%] -left-[10%] h-[130%] w-[50%]"],
      ["var(--art-blue)", "-top-[20%] left-[42%] h-[130%] w-[36%]"],
      ["var(--art-sky)", "-top-[40%] left-[66%] h-[130%] w-[40%]"],
      ["var(--art-peach)", "top-[30%] left-[70%] h-[120%] w-[40%]"],
      ["var(--art-coral)", "top-[85%] left-[56%] h-[90%] w-[60%]"],
    ],
  },
  whatsapp: {
    base: "oklch(from var(--chat-whatsapp) 0.86 0.07 h)",
    blobs: [
      ["var(--chat-whatsapp)", "-top-[45%] -left-[20%] h-[85%] w-[90%]"],
      ["var(--art-sky)", "-top-[20%] -right-[25%] h-[70%] w-[70%]"],
      ["var(--chat-whatsapp-wall)", "top-[45%] left-[20%] h-[60%] w-[90%]"],
      ["var(--art-peach)", "top-[80%] -left-[20%] h-[50%] w-[100%]"],
    ],
  },
  telegram: {
    base: "var(--art-sky)",
    blobs: [
      ["var(--chat-telegram)", "-top-[45%] -left-[20%] h-[85%] w-[90%]"],
      ["var(--art-blue)", "-top-[40%] -right-[25%] h-[70%] w-[70%]"],
      ["var(--chat-telegram-wall)", "top-[45%] left-[20%] h-[60%] w-[90%]"],
      ["var(--art-peach)", "top-[84%] -left-[20%] h-[50%] w-[100%]"],
    ],
  },
  mist: {
    base: "var(--primary-subtle)",
    blobs: [
      ["var(--art-sky)", "-top-[50%] -right-[10%] h-[110%] w-[60%]"],
      ["var(--art-peach)", "top-[35%] -right-[20%] h-[110%] w-[50%]"],
    ],
  },
}

/** The same light, painted in one channel's colour. */
function tinted(color: string): (typeof layers)[ArtworkTone] {
  return {
    base: `oklch(from ${color} 0.9 0.05 h)`,
    blobs: [
      [`oklch(from ${color} 0.72 min(c, 0.14) h)`, "-top-[70%] -left-[15%] h-[150%] w-[75%]"],
      ["var(--art-sky)", "-top-[60%] -right-[20%] h-[140%] w-[70%]"],
      ["var(--art-peach)", "top-[45%] left-[15%] h-[110%] w-[95%]"],
    ],
  }
}

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")"

export function Artwork({
  tone = "dawn",
  tint,
  still = false,
  scrim,
  className,
}: {
  tone?: ArtworkTone
  /** A colour token to paint with instead of a tone, e.g. `brandColor("line")`. */
  tint?: string
  /** Turns the slow drift off. */
  still?: boolean
  /** Deepens the side that carries white text, so it stays readable at any width. */
  scrim?: "left" | "top"
  className?: string
}) {
  const { base, blobs } = tint ? tinted(tint) : layers[tone]
  return (
    <div
      aria-hidden
      data-slot="artwork"
      className={cn("pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit]", className)}
      style={{ backgroundColor: base }}
    >
      {blobs.map(([color, position], i) => (
        <span
          key={i}
          className={cn("absolute scale-125", !still && "animate-drift", position)}
          style={{ backgroundImage: `radial-gradient(closest-side, ${color} 35%, transparent)`, animationDelay: `${i * -4}s`, animationDirection: i % 2 ? "alternate-reverse" : undefined }}
        />
      ))}
      {scrim && (
        <span
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(${scrim === "left" ? "to right" : "to bottom"}, var(--art-base) 25%, transparent 100%)`,
          }}
        />
      )}
      <span className="absolute inset-0 opacity-15" style={{ backgroundImage: grain }} />
    </div>
  )
}
