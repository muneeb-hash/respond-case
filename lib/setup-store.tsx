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
import { newAgent, type AgentConfig, type AgentTemplateId } from "@/lib/agent"
import { channels, type ChannelId } from "@/lib/channels"
import { emptyProfile, type Profile } from "@/lib/onboarding"
import type { NumberKind } from "@/lib/whatsapp-number"

/** Who answers a new chat first. */
export type Replies = "agent" | "team"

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
  /** The agent this business is creating. It answers customers once `replies` is "agent". */
  agent: AgentConfig | null
  /** What the person said about their WhatsApp number. */
  numberKind: NumberKind | null
  /** Watched a message arrive through the shared test number, before connecting anything. */
  testMessage: boolean
  firstMessage: boolean
  connected: ChannelId[]
  /** Set by publishing an agent, or by choosing to answer without one. */
  replies: Replies | null
  /** The agent has answered the first message, so the Inbox plays that only once. */
  agentAnswered: boolean
  /** Who steps in when a person is needed: an invited email, or "you". */
  takeover: string | null
  /** True once someone says they are finished with the guide. */
  guideClosed: boolean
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
  agent: null,
  numberKind: null,
  testMessage: false,
  firstMessage: false,
  connected: [],
  replies: null,
  agentAnswered: false,
  takeover: null,
  guideClosed: false,
}

const KEY = "respond-case:setup:v2"

/** An agent saved before there were templates is one nobody created, so it goes. */
function migrateAgent(s: SetupState): SetupState {
  if (!s.agent || s.agent.template) return s
  return { ...s, agent: null, replies: s.replies === "agent" ? null : s.replies }
}

/** WhatsApp setup saved before it asked about the number starts again, unless it was already connected. */
function migrate(s: SetupState): SetupState {
  const saved = s.steps.whatsapp
  if (!saved || "number" in saved) return s
  const steps = { ...s.steps }
  if (s.connected.includes("whatsapp")) steps.whatsapp = { number: "done", details: "done", "connect-meta": "done", "first-message": "in-progress" }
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
  /** Goes back to an earlier step. The steps after it open again one by one. */
  reopenStep: (c: ChannelId, stepId: string) => void
  chooseNumber: (kind: NumberKind) => void
  stopAtMeta: (screen: number | null) => void
  /** Starts a draft. An agent that is already there is replaced. */
  startAgent: (template: AgentTemplateId) => void
  updateAgent: (patch: Partial<AgentConfig>) => void
  /** Puts the agent to work on every new chat, so nobody has to make it the default first. */
  publishAgent: () => void
  agentAnswers: () => void
  skipStep: (c: ChannelId, stepId: string) => void
  markExited: (c: ChannelId) => void
  receiveTestMessage: () => void
  receiveFirstMessage: () => void
  answerWithoutAgent: () => void
  /** Null opens the question again. */
  chooseTakeover: (who: string | null) => void
  closeGuide: () => void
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
        setState(migrateAgent(migrate({ ...initial, ...saved, profile: { ...emptyProfile, ...saved.profile } })))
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
      reopenStep: (c, stepId) =>
        setState((s) => {
          const ids = channels[c].steps.map((x) => x.id)
          const before = ids.slice(0, ids.indexOf(stepId))
          const kept = Object.fromEntries(before.map((id) => [id, s.steps[c]?.[id] ?? "done"]))
          return { ...s, metaStop: null, steps: { ...s.steps, [c]: { ...kept, [stepId]: "in-progress" } }, lastStep: { ...s.lastStep, [c]: stepId } }
        }),
      chooseNumber: (kind) => setState((s) => ({ ...s, numberKind: kind })),
      stopAtMeta: (screen) => setState((s) => ({ ...s, metaStop: screen })),
      startAgent: (template) => setState((s) => ({ ...s, agent: newAgent(template, s.account?.company || "your business") })),
      updateAgent: (patch) => setState((s) => (s.agent ? { ...s, agent: { ...s.agent, ...patch } } : s)),
      publishAgent: () => setState((s) => ({ ...s, replies: "agent" })),
      agentAnswers: () => setState((s) => ({ ...s, agentAnswered: true })),
      markExited: (c) => {
        const connected = state.connected.includes(c)
        if (!connected && state.steps[c]) track("channel_setup_exited", { channel: c, lastStep: state.lastStep[c] })
      },
      receiveTestMessage: () => setState((s) => ({ ...s, testMessage: true })),
      receiveFirstMessage: () => {
        track("first_inbound_message_received")
        setState((s) => ({ ...s, firstMessage: true }))
      },
      answerWithoutAgent: () => setState((s) => ({ ...s, replies: "team" })),
      chooseTakeover: (who) => setState((s) => ({ ...s, takeover: who })),
      closeGuide: () => setState((s) => ({ ...s, guideClosed: true })),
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
