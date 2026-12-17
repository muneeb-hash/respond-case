import type { ReactNode } from "react"

import { AppShell } from "@/components/app-shell"
import { TooltipProvider } from "@/components/ui/tooltip"
import { newAgent } from "@/lib/agent"
import { emptyProfile, type Profile } from "@/lib/onboarding"
import { SetupProvider, type SetupState } from "@/lib/setup-store"

/** Answers from a finished sign-up. */
export const demoProfile: Profile = { ...emptyProfile, industry: "retail", size: "1-10", customers: "b2c", reasons: ["support"], role: "Owner" }

/** Puts the prototype in a known state before a screen story renders. */
export function seed(patch: Partial<SetupState> = {}) {
  const state: SetupState = {
    account: { name: "Maya Chen", email: "maya@tideandclay.co", company: "Tide & Clay" },
    profile: demoProfile, welcomeStep: 2, onboarded: true,
    channel: null, steps: {}, metaStop: null, lastStep: {},
    address: {}, agent: null, numberKind: null, testMessage: false, firstMessage: false, connected: [],
    replies: null, agentAnswered: false, takeover: null, guideClosed: false,
    ...patch,
  }
  window.localStorage.setItem("respond-case:setup:v2", JSON.stringify(state))
}

export const screenParams = (pathname: string) => ({
  layout: "fullscreen" as const,
  nextjs: { appDirectory: true, navigation: { pathname } },
})

export function Shell({ children }: { children: ReactNode }) {
  return <TooltipProvider><SetupProvider><AppShell>{children}</AppShell></SetupProvider></TooltipProvider>
}

const atMeta = { numberKind: "new", channel: "whatsapp", steps: { whatsapp: { number: "done", details: "done", "connect-meta": "in-progress" } }, lastStep: { whatsapp: "connect-meta" } } as const
export const whatsappStates = {
  atMeta,
  closedEarly: { ...atMeta, metaStop: 2 },
  connected: { numberKind: "new", channel: "whatsapp", steps: { whatsapp: { number: "done", details: "done", "connect-meta": "done", "first-message": "in-progress" } }, address: { whatsapp: "+60 12 345 6789" }, connected: ["whatsapp"] },
} satisfies Record<string, Partial<SetupState>>

/** The first message is in, and nobody has decided anything about it yet. */
export const messageIn = { ...whatsappStates.connected, firstMessage: true } satisfies Partial<SetupState>
/** A template, filled in and not published yet. */
export const draft = { agent: newAgent("support", "Tide & Clay") } satisfies Partial<SetupState>
/** Just published: the first customer is still waiting for the answer. */
export const published = { ...messageIn, ...draft, replies: "agent" } satisfies Partial<SetupState>
/** The whole path works: a channel, a message, an agent, a teammate. */
export const wholePath = { ...published, agentAnswered: true, takeover: "dana@tideandclay.co" } satisfies Partial<SetupState>
