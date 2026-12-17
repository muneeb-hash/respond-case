import type { Brand } from "@/components/brand-icons"
import { AgentAvatar, PersonAvatar } from "@/components/person-avatar"
import { cn } from "@/lib/utils"

/** One question and its answer, small enough to sit inside a banner without being cropped. */
export function ChatPeek({ channel, question, answer, className }: { channel: Brand; question: string; answer: string; className?: string }) {
  const bubble = "rounded-xl bg-chat-surface px-3 py-2 text-base text-chat-text shadow-raised"
  return (
    <div data-slot="chat-peek" className={cn("flex w-full flex-col gap-3", className)}>
      <div className="flex animate-rise items-end gap-2.5 pr-6">
        <PersonAvatar name="Sofia Reyes" channel={channel} />
        <p className={cn(bubble, "rounded-bl-sm")}>{question}</p>
      </div>
      <div className="flex animate-rise flex-row-reverse items-end gap-2.5 pl-6" style={{ animationDelay: "160ms" }}>
        <AgentAvatar />
        <p className={cn(bubble, "rounded-br-sm")}>{answer}</p>
      </div>
    </div>
  )
}
