"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"

import type { StepStatus } from "@/components/step-list"
import { track } from "@/lib/analytics"
import { defaultAgent, type AgentConfig } from "@/lib/agent"
import { channels, type ChannelId } from "@/lib/channels"
import { emptyProfile, type Profile } from "@/lib/onboarding"

export interface Account {
  name: string
  email: string
  /** Asked in the first step after sign-up. */
  company: string
}

/** Prototype: the account behind "Continue with Google" and the jump links. */
export const demoAccount: Account = { name: "Maya Chen", email: "maya@tideandclay.co", company: "Tide & Clay" }

export interface SetupState {
  account: Account | null
  profile: Profile
  /** 0 to 2: the step to return to after a refresh. */
  welcomeStep: number
  /** True once the three steps after sign-up are finished. */
  onboarded: boolean
  channel: ChannelId | null
  /** Status per channel, per step id */
  steps: Partial<Record<ChannelId, Record<string, StepStatus>>>
  /** Meta's window was closed early: which of its screens was showing, counted from 0. */
  metaStop: number | null
  lastStep: Partial<Record<ChannelId, string>>
  /** The number or bot customers message, as typed during setup. */
  address: Partial<Record<ChannelId, string>>
  agent: AgentConfig
  testChatTried: boolean
  firstMessage: boolean
  connected: ChannelId[]
}

const initial: SetupState = {
  account: null,
  profile: emptyProfile,
  welcomeStep: 0,
  onboarded: false,
  channel: null,
  steps: {},
  metaStop: null,
  lastStep: {},
  address: {},
  agent: defaultAgent,
  testChatTried: false,
  firstMessage: false,
  connected: [],
}

const KEY = "respond-case:setup:v2"

/** WhatsApp setup saved before it was cut to three steps starts again, unless it was already connected. */
function migrate(s: SetupState): SetupState {
  const saved = s.steps.whatsapp
  if (!saved || channels.whatsapp.steps.some((x) => x.id in saved)) return s
  const steps = { ...s.steps }
  if (s.connected.includes("whatsapp")) steps.whatsapp = { details: "done", "connect-meta": "done", "first-message": "in-progress" }
  else delete steps.whatsapp
  return { ...s, steps }
}

interface Store {
  state: SetupState
  ready: boolean
  signUp: (a: Account) => void
  setCompany: (company: string) => void
  updateProfile: (patch: Partial<Profile>) => void
  goToWelcomeStep: (step: number) => void
  finishWelcome: () => void
  /** Prototype: lets a reviewer open any screen without signing up first. */
  ensureDemoAccount: () => void
  chooseChannel: (c: ChannelId) => void
  startChannel: (c: ChannelId) => void
  completeStep: (c: ChannelId, stepId: string, address?: string) => void
  stopAtMeta: (screen: number | null) => void
  updateAgent: (patch: Partial<AgentConfig>) => void
  skipStep: (c: ChannelId, stepId: string) => void
  markExited: (c: ChannelId) => void
  tryTestChat: () => void
  receiveFirstMessage: () => void
  reset: () => void
}

const Ctx = createContext<Store | null>(null)

export function SetupProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SetupState>(initial)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY)
      // Hydrating from localStorage after mount avoids a server/client mismatch.
      if (raw) {
        const saved = JSON.parse(raw)
        // Answers saved by an older version may miss newer questions.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState(migrate({ ...initial, ...saved, profile: { ...emptyProfile, ...saved.profile } }))
      }
    } catch {
      /* ignore */
    }
    setReady(true)
  }, [])

  // Analytics fire from an effect, not inside the state updater, so they run once.
  const trackedConnected = useRef<ChannelId[] | null>(null)
  useEffect(() => {
    if (!ready) return
    if (trackedConnected.current === null) {
      trackedConnected.current = [...state.connected]
      return
    }
    for (const c of state.connected) {
      if (!trackedConnected.current.includes(c)) {
        trackedConnected.current.push(c)
        track("channel_connected", { channel: c })
      }
    }
  }, [state.connected, ready])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state, ready])

  const completeStep = useCallback((c: ChannelId, stepId: string, address?: string) => {
    setState((s) => {
      const def = channels[c]
      const idx = def.steps.findIndex((x) => x.id === stepId)
      if (idx < 0) return s
      const cur = { ...(s.steps[c] ?? {}) }
      cur[stepId] = "done"
      const next = def.steps[idx + 1]
      if (next && (cur[next.id] ?? "not-started") === "not-started") {
        cur[next.id] = "in-progress"
      }
      const ready = def.steps[idx].connects || def.steps.every((x) => cur[x.id] === "done" || cur[x.id] === "skipped")
      let connected = s.connected
      if (ready && !connected.includes(c)) {
        connected = [...connected, c]
      }
      return {
        ...s,
        steps: { ...s.steps, [c]: cur },
        metaStop: null,
        connected,
        address: address ? { ...s.address, [c]: address } : s.address,
        lastStep: { ...s.lastStep, [c]: next?.id ?? stepId },
      }
    })
  }, [])

  const store = useMemo<Store>(
    () => ({
      state,
      ready,
      signUp: (a) => setState({ ...initial, account: a }),
      setCompany: (company) => setState((s) => (s.account ? { ...s, account: { ...s.account, company } } : s)),
      updateProfile: (patch) => setState((s) => ({ ...s, profile: { ...s.profile, ...patch } })),
      goToWelcomeStep: (step) => setState((s) => ({ ...s, welcomeStep: step })),
      finishWelcome: () => setState((s) => ({ ...s, onboarded: true })),
      ensureDemoAccount: () => setState((s) => (s.account && s.onboarded ? s : { ...s, account: s.account?.company ? s.account : demoAccount, onboarded: true })),
      chooseChannel: (c) => setState((s) => ({ ...s, channel: c })),
      startChannel: (c) => {
        track("channel_setup_started", { channel: c })
        setState((s) => {
          const first = channels[c].steps[0].id
          const cur = { ...(s.steps[c] ?? {}) }
          if (!cur[first]) cur[first] = "in-progress"
          return {
            ...s,
            channel: c,
            steps: { ...s.steps, [c]: cur },
            lastStep: { ...s.lastStep, [c]: s.lastStep[c] ?? first },
          }
        })
      },
      completeStep,
      skipStep: (c, stepId) =>
        setState((s) => {
          const def = channels[c]
          const idx = def.steps.findIndex((x) => x.id === stepId)
          const cur = { ...(s.steps[c] ?? {}) }
          cur[stepId] = "skipped"
          const next = def.steps[idx + 1]
          if (next && (cur[next.id] ?? "not-started") === "not-started") cur[next.id] = "in-progress"
          const allDone = def.steps.every((x) => cur[x.id] === "done" || cur[x.id] === "skipped")
          return {
            ...s,
            steps: { ...s.steps, [c]: cur },
            lastStep: { ...s.lastStep, [c]: next?.id ?? stepId },
            connected: allDone && !s.connected.includes(c) ? [...s.connected, c] : s.connected,
          }
        }),
      stopAtMeta: (screen) => setState((s) => ({ ...s, metaStop: screen })),
      updateAgent: (patch) => setState((s) => ({ ...s, agent: { ...s.agent, ...patch } })),
      markExited: (c) => {
        const connected = state.connected.includes(c)
        if (!connected && state.steps[c]) track("channel_setup_exited", { channel: c, lastStep: state.lastStep[c] })
      },
      tryTestChat: () => setState((s) => ({ ...s, testChatTried: true })),
      receiveFirstMessage: () => {
        track("first_inbound_message_received")
        setState((s) => ({ ...s, firstMessage: true }))
      },
      reset: () => {
        try {
          window.localStorage.removeItem(KEY)
        } catch {
          /* ignore */
        }
        setState(initial)
      },
    }),
    [state, ready, completeStep]
  )

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export function useSetup() {
  const v = useContext(Ctx)
  if (!v) throw new Error("useSetup must be used inside <SetupProvider>")
  return v
}
