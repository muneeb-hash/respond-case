import type { Brand } from "@/components/brand-icons"
import { AgentAvatar, PersonAvatar } from "@/components/person-avatar"
import { cn } from "@/lib/utils"

/** One question and its answer, small enough to sit inside a banner without being cropped. */
export function ChatPeek({ channel, question, answer, className }: { channel: Brand; question: string; answer: string; className?: string }) {
  const bubble = "rounded-2xl bg-chat-surface px-3.5 py-2 text-sm leading-snug text-chat-text shadow-float"
  return (
    <div data-slot="chat-peek" className={cn("flex w-full flex-col gap-3", className)}>
      <div className="flex animate-rise items-end gap-2.5 pr-6">
        <PersonAvatar person="sofia" channel={channel} size="sm" />
        <p className={cn(bubble, "rounded-bl-md")}>{question}</p>
      </div>
      <div className="flex animate-rise flex-row-reverse items-end gap-2.5 pl-6" style={{ animationDelay: "160ms" }}>
        <AgentAvatar size="sm" />
        <p className={cn(bubble, "rounded-br-md")}>{answer}</p>
      </div>
    </div>
  )
}
