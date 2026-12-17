import { cn } from "@/lib/utils"

/** Soft light over a horizon, as blurred patches from the top down. */
const blobs: [string, string][] = [
  ["var(--art-base)", "-top-[35%] -left-[20%] h-[85%] w-[100%]"],
  ["var(--art-deep)", "-top-[40%] right-[-25%] h-[70%] w-[80%]"],
  ["var(--art-sky)", "top-[38%] -left-[25%] h-[50%] w-[95%]"],
  ["var(--art-peach)", "top-[62%] left-[10%] h-[50%] w-[110%]"],
  ["var(--art-coral)", "top-[86%] -left-[15%] h-[45%] w-[130%]"],
]

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E\")"

/**
 * The brand artwork, built from tokens, so it needs no image files and follows
 * the palette. Decorative only, and kept to sign-up.
 */
export function Artwork({
  still = false,
  scrim = false,
  className,
}: {
  /** Turns the slow drift off. */
  still?: boolean
  /** Deepens the top, so white text there stays readable at any width. */
  scrim?: boolean
  className?: string
}) {
  return (
    <div
      aria-hidden
      data-slot="artwork"
      className={cn("pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit]", className)}
      style={{ backgroundColor: "var(--art-blue)" }}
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
            backgroundImage: "linear-gradient(to bottom, var(--art-base) 25%, transparent 100%)",
          }}
        />
      )}
      <span className="absolute inset-0 opacity-15" style={{ backgroundImage: grain }} />
    </div>
  )
}
