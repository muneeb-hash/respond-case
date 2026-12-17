"use client"

import { useCallback, useState } from "react"

import type { InboxMessage } from "@/lib/inbox-data"

/** A chat that answers itself after a short pause. `answer` is read when you ask, so it always uses the latest settings. */
export function useScriptedChat(answer: (question: string) => Omit<InboxMessage, "id">[]) {
  const [messages, setMessages] = useState<InboxMessage[]>([])
  const [typing, setTyping] = useState(false)
  const ask = useCallback(
    (text: string) => {
      setMessages((m) => [...m, { id: crypto.randomUUID(), from: "customer", text }])
      setTyping(true)
      window.setTimeout(() => {
        setMessages((m) => [...m, ...answer(text).map((a) => ({ ...a, id: crypto.randomUUID() }))])
        setTyping(false)
      }, 1100)
    },
    [answer]
  )
  const clear = useCallback(() => setMessages([]), [])
  return { messages, typing, ask, clear }
}
