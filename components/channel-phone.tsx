import { BatteryFullIcon, CheckCheckIcon, ChevronLeftIcon, MicIcon, PaperclipIcon, SignalHighIcon, WifiIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export interface PhoneMessage {
  id: string
  from: "customer" | "business"
  text: string
}

export interface ChannelPhoneProps {
  channel: "whatsapp" | "telegram"
  /** Name the customer sees at the top of the chat. */
  businessName: string
  /** Number or bot username. */
  address?: string
  messages: PhoneMessage[]
  /** The business is writing. */
  typing?: boolean
  /** Line under the name. Defaults to "online". */
  status?: string
  className?: string
}

const skins = {
  whatsapp: { bar: "bg-chat-whatsapp-bar", wall: "bg-chat-whatsapp-wall", own: "bg-chat-whatsapp-bubble" },
  telegram: { bar: "bg-chat-telegram-bar", wall: "bg-chat-telegram-wall", own: "bg-chat-telegram-bubble" },
}

/** What the customer sees on their own phone. It updates as setup moves on. */
export function ChannelPhone({
  channel,
  businessName,
  address,
  messages,
  typing = false,
  status = "online",
  className,
}: ChannelPhoneProps) {
  const skin = skins[channel]
  return (
    <figure
      data-slot="channel-phone"
      aria-label={`Preview: what a customer sees in ${channel === "whatsapp" ? "WhatsApp" : "Telegram"}`}
      className={cn(
        "relative flex aspect-[9/17.5] w-64 flex-col rounded-[2.6rem] bg-ink p-2 shadow-device",
        className
      )}
    >
      <div className={cn("flex min-h-0 flex-1 flex-col overflow-hidden rounded-[2.1rem] text-chat-text", skin.wall)}>
        <div className={cn("flex flex-col gap-2 px-3 pt-2.5 pb-2.5 text-chat-surface", skin.bar)}>
          <div aria-hidden className="flex items-center justify-between px-2 text-[0.625rem] font-semibold">
            <span>9:41</span>
            <span className="absolute top-3.5 left-1/2 h-4 w-16 -translate-x-1/2 rounded-pill bg-ink" />
            <span className="flex items-center gap-1 [&_svg]:size-3">
              <SignalHighIcon />
              <WifiIcon />
              <BatteryFullIcon />
            </span>
          </div>
          <div className="flex items-center gap-2 pt-1.5">
            <ChevronLeftIcon aria-hidden className="-ml-1 size-4 shrink-0" />
            <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-pill bg-chat-surface/25 text-xs font-bold">
              {businessName.slice(0, 1).toUpperCase()}
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-[0.8125rem] font-semibold">{businessName}</span>
              <span className="truncate text-[0.6875rem]">{address ?? status}</span>
            </span>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden p-2.5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "max-w-[84%] animate-pop rounded-xl px-2.5 py-1.5 text-xs leading-snug shadow-raised",
                m.from === "customer" ? cn("self-end rounded-br-sm", skin.own) : "self-start rounded-bl-sm bg-chat-surface"
              )}
            >
              {m.text}
              <span aria-hidden className="mt-0.5 flex items-center justify-end gap-0.5 text-[0.5625rem] text-chat-meta">
                9:41
                {m.from === "customer" && <CheckCheckIcon className="size-3 text-chat-telegram" />}
              </span>
            </div>
          ))}
          {typing && <TypingDots className="self-start rounded-xl rounded-bl-sm bg-chat-surface px-3 py-2.5 shadow-raised" />}
        </div>
        <div aria-hidden className="flex items-center gap-1.5 p-2 pb-4">
          <span className="flex h-8 flex-1 items-center justify-between rounded-pill bg-chat-surface px-3 text-[0.6875rem] text-chat-meta">
            Message
            <PaperclipIcon className="size-3" />
          </span>
          <span className={cn("grid size-8 place-items-center rounded-pill text-chat-surface", skin.bar)}>
            <MicIcon className="size-3.5" />
          </span>
        </div>
      </div>
    </figure>
  )
}

export function TypingDots({ className }: { className?: string }) {
  return (
    <span role="status" className={cn("inline-flex items-center gap-1", className)}>
      <span className="sr-only">Writing a reply</span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          className="size-1.5 animate-typing rounded-pill bg-current opacity-50"
          style={{ animationDelay: `${i * 160}ms` }}
        />
      ))}
    </span>
  )
}
