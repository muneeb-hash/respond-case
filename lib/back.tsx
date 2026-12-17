"use client"

import { usePathname } from "next/navigation"
import { createContext, useContext, useState, type ReactNode } from "react"

import { useSetup } from "@/lib/setup-store"

/** Pages worth naming in a back link. */
const places: Record<string, string> = {
  "/get-started": "Get started",
  "/home": "Home",
  "/inbox": "Inbox",
  "/channels/connect": "Channels",
}

const CameFrom = createContext<string | undefined>(undefined)

/** Remembers the page before this one, so "back" means where you came from. */
export function BackProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [trail, setTrail] = useState<{ path: string; from?: string }>({ path: pathname })
  if (trail.path !== pathname) setTrail({ path: pathname, from: trail.path })
  return <CameFrom value={trail.from}>{children}</CameFrom>
}

/**
 * Where a back link goes: the page someone came from, or the page above this
 * one when they opened it directly. Without a parent that is the guide, and
 * Home once the guide is over.
 */
export function useBack(parent?: "/channels/connect"): { href: string; label: string } {
  const from = useContext(CameFrom)
  const { guideClosed } = useSetup().state
  // Channels is only the way back from a channel. For other pages it is a neighbour in the sidebar.
  const known = from && places[from] && !(guideClosed && from === "/get-started") && (parent || from !== "/channels/connect")
  const href = known ? from : (parent ?? (guideClosed ? "/home" : "/get-started"))
  return { href, label: places[href] }
}
