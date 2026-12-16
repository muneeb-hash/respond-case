import type { ReactNode } from "react"
import { screen } from "storybook/test"

import { AppShell } from "@/components/app-shell"
import { TooltipProvider } from "@/components/ui/tooltip"
import { defaultAgent } from "@/lib/agent"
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
    address: {}, agent: defaultAgent, testChatTried: false, firstMessage: false, connected: [],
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

const atMeta = { channel: "whatsapp", steps: { whatsapp: { details: "done", "connect-meta": "in-progress" } }, lastStep: { whatsapp: "connect-meta" } } as const
export const whatsappStates = {
  atMeta,
  closedEarly: { ...atMeta, metaStop: 2 },
  connected: { channel: "whatsapp", steps: { whatsapp: { details: "done", "connect-meta": "done", "first-message": "in-progress" } }, address: { whatsapp: "+60 12 345 6789" }, connected: ["whatsapp"] },
} satisfies Record<string, Partial<SetupState>>

/** Asks the AI Agent one of its example questions in the open chat. */
export async function finishGuide(userEvent: { click: (el: Element) => Promise<void> }) {
  const chat = await screen.findByRole("dialog")
  const starter = [...chat.querySelectorAll("button")].find((b) => /\?$|damaged/.test(b.textContent ?? ""))
  await userEvent.click(starter!)
}
