import { encode } from "uqr"

import { cn } from "@/lib/utils"

/** A scannable code. Always dark on white, in both themes, so every camera can read it. */
export function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const { data, size } = encode(value, { border: 0 })
  const path = data.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : ""))).join("")
  return (
    <div data-slot="qr-code" className={cn("rounded-surface bg-chat-surface p-3 text-chat-text ring-1 ring-border", className)}>
      <svg role="img" aria-label={label} viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges" fill="currentColor" className="block w-full">
        <path d={path} />
      </svg>
    </div>
  )
}
