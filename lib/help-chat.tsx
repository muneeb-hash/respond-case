"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"

import { avaTurn } from "@/lib/ava"
import { useScriptedChat } from "@/lib/use-scripted-chat"

interface HelpChat extends ReturnType<typeof useScriptedChat> {
  /** Whether the floating chat is open. Any screen can open it. */
  open: boolean
  setOpen: (open: boolean) => void
}

const Ctx = createContext<HelpChat | null>(null)

/** One conversation with Ava that stays with you from page to page. */
export function HelpChatProvider({ children }: { children: ReactNode }) {
  const { messages, typing, ask, clear } = useScriptedChat(avaTurn)
  const [open, setOpen] = useState(false)
  const value = useMemo(() => ({ messages, typing, ask, clear, open, setOpen }), [messages, typing, ask, clear, open])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useHelpChat() {
  const v = useContext(Ctx)
  if (!v) throw new Error("useHelpChat must be used inside <HelpChatProvider>")
  return v
}
