import { CalendarCheckIcon } from "lucide-react"

import { Artwork } from "@/components/artwork"
import { TypingDots } from "@/components/channel-phone"
import { AgentAvatar, PersonAvatar, type PersonId } from "@/components/person-avatar"
import type { Brand } from "@/components/brand-icons"
import { cn } from "@/lib/utils"

const rows: { person: PersonId; channel: Brand; name: string; text: string; time: string }[] = [
  { person: "marcus", channel: "telegram", name: "Marcus", text: "Can I get a replacement?", time: "10:26" },
  { person: "aisha", channel: "instagram", name: "Aisha", text: "Do you deliver to Penang?", time: "09:32" },
  { person: "kenji", channel: "messenger", name: "Kenji", text: "Got it. Thanks!", time: "08:11" },
]

/**
 * The sign-up picture: one real exchange, told by the product's own pieces.
 * A customer asks on WhatsApp, the AI Agent answers, the booking is made.
 */
export function HeroScene({ className }: { className?: string }) {
  const card = "animate-rise rounded-surface bg-chat-surface text-chat-text shadow-device"
  return (
    <section
      data-slot="hero-scene"
      aria-label="One inbox for every customer message"
      className={cn("relative flex flex-col justify-between gap-10 overflow-hidden rounded-panel p-10 text-chat-surface xl:p-14", className)}
    >
      <Artwork tone="dawn" />
      <h2 className="relative max-w-[16ch] animate-rise text-4xl leading-[1.08] font-semibold tracking-tight xl:text-5xl">
        Every customer message, answered.
      </h2>
      <div aria-hidden className="relative mx-auto w-full max-w-lg">
        <div className={cn(card, "mr-10 flex flex-col p-2")} style={{ animationDelay: "120ms" }}>
          {rows.map((r) => (
            <div key={r.name} className="flex items-center gap-3 rounded-control p-3">
              <PersonAvatar person={r.person} channel={r.channel} />
              <span className="flex min-w-0 flex-1 flex-col leading-snug">
                <span className="text-sm font-semibold">{r.name}</span>
                <span className="truncate text-sm text-chat-meta">{r.text}</span>
              </span>
              <span className="text-xs text-chat-meta tabular-nums">{r.time}</span>
            </div>
          ))}
        </div>
        <div className={cn(card, "relative -mt-3 ml-12 flex flex-col gap-3 p-5")} style={{ animationDelay: "320ms" }}>
          <div className="flex items-end gap-2.5">
            <PersonAvatar person="sofia" channel="whatsapp" size="sm" />
            <p className="rounded-2xl rounded-bl-md bg-chat-telegram-wall/45 px-3.5 py-2 text-sm">Two of us, Saturday at 15:30?</p>
          </div>
          <div className="flex flex-row-reverse items-end gap-2.5">
            <AgentAvatar size="sm" />
            <p className="rounded-2xl rounded-br-md bg-art-tint px-3.5 py-2 text-sm">Done! You are booked for 15:30.</p>
          </div>
          <p className="flex items-center gap-2 pt-1 text-sm font-medium text-chat-whatsapp">
            <CalendarCheckIcon className="size-4" />
            Booked by your AI Agent
          </p>
        </div>
        <div className={cn(card, "absolute -bottom-9 left-4 flex items-center gap-2.5 px-4 py-3")} style={{ animationDelay: "620ms" }}>
          <PersonAvatar person="camila" channel="whatsapp" size="sm" />
          <TypingDots />
        </div>
      </div>
      <p className="relative max-w-[46ch] animate-rise text-base leading-relaxed font-medium text-ink" style={{ animationDelay: "760ms" }}>
        WhatsApp, Telegram, Instagram and Messenger in one inbox, with an AI Agent that replies first and hands over when it should.
      </p>
    </section>
  )
}
