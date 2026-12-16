"use client"

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"

import { agentReply } from "@/lib/agent"
import type { InboxMessage } from "@/lib/inbox-data"
import { useSetup } from "@/lib/setup-store"

interface AgentChat {
  messages: InboxMessage[]
  typing: boolean
  ask: (text: string) => void
  clear: () => void
  /** Whether the floating chat is open. Any screen can open it. */
  open: boolean
  setOpen: (open: boolean) => void
}

const Ctx = createContext<AgentChat | null>(null)

/** One test conversation, shared by the floating button and the AI Agent page. */
export function AgentChatProvider({ children }: { children: ReactNode }) {
  const { state, tryTestChat } = useSetup()
  const agent = state.agent
  const [messages, setMessages] = useState<InboxMessage[]>([])
  const [typing, setTyping] = useState(false)
  const [open, setOpen] = useState(false)

  const ask = useCallback(
    (text: string) => {
      tryTestChat()
      setMessages((m) => [...m, { id: crypto.randomUUID(), from: "customer", text }])
      setTyping(true)
      window.setTimeout(() => {
        setMessages((m) => [...m, { id: crypto.randomUUID(), from: "agent", text: agentReply(text, agent) }])
        setTyping(false)
      }, 1100)
    },
    [agent, tryTestChat]
  )

  const value = useMemo(
    () => ({ messages, typing, ask, clear: () => setMessages([]), open, setOpen }),
    [messages, typing, ask, open]
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAgentChat() {
  const v = useContext(Ctx)
  if (!v) throw new Error("useAgentChat must be used inside <AgentChatProvider>")
  return v
}
