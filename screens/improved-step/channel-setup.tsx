"use client"

import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"

import { Artwork } from "@/components/artwork"
import { ChannelIcon } from "@/components/brand-icons"
import { ChannelPhone, type PhoneMessage } from "@/components/channel-phone"
import { MetaWindow } from "@/components/meta-window"
import { Prerequisites } from "@/components/prerequisites"
import { SetupPanel } from "@/components/setup-panel"
import { StatusLine, type StatusLineProps } from "@/components/status-line"
import { BotTokenForm, BusinessDetailsForm, FirstMessageStep, MetaConnectStep, OutsideStep, SendTestStep } from "@/components/step-forms"
import { StepOverview } from "@/components/step-overview"
import { StepPanel } from "@/components/step-panel"
import { TestModeBanner } from "@/components/test-mode-banner"
import { VideoGuide } from "@/components/video-guide"
import { WhatsAppCosts } from "@/components/whatsapp-costs"
import { agentReply } from "@/lib/agent"
import { useAgentChat } from "@/lib/agent-chat"
import { track } from "@/lib/analytics"
import { buildSteps, channels, type ChannelId } from "@/lib/channels"
import { useSetup } from "@/lib/setup-store"

const botFather = "https://t.me/BotFather"

/** Sample addresses. The number would come back from Meta, the name from Telegram. */
const samples: Record<ChannelId, { address: string; link: string }> = {
  whatsapp: { address: "+60 12 345 6789", link: "wa.me/60123456789" },
  telegram: { address: "@your_first_bot", link: "t.me/your_first_bot" },
}

/** How long a "done" message stays before the line goes back to what is still going on. */
const newsDuration = 5000

/**
 * Improved channel connection step.
 * Steps once, at the top. Below them one panel that never changes size: the
 * current task, its button on the bottom edge, and a status line that carries
 * successes, waits and reminders without moving anything. WhatsApp's first two
 * steps have no line: they already show where things stand. Errors appear under
 * the field they belong to. A video is one press away for people who prefer it.
 */
export function ChannelSetupScreen({ channel }: { channel: ChannelId }) {
  const router = useRouter()
  const {
    state, ready, startChannel, completeStep, skipStep, stopAtMeta, setCompany, updateProfile, receiveFirstMessage, markExited,
  } = useSetup()
  const { setOpen } = useAgentChat()
  const def = channels[channel]
  const statuses = state.steps[channel]
  const started = Boolean(statuses && Object.keys(statuses).length > 0)
  const connected = state.connected.includes(channel)
  const address = state.address[channel]
  const sample = samples[channel]
  /** The Inbox demo uses the first connected channel. */
  const firstLive = state.connected[0] === channel
  const arrived = firstLive && state.firstMessage
  const company = state.account?.company ?? "Your business"
  const [busy, setBusy] = useState(false)
  const [opened, setOpened] = useState<string | null>(null)
  const [metaOpen, setMetaOpen] = useState(false)
  const [news, setNews] = useState<string | null>(null)
  useEffect(() => {
    if (!news) return
    const t = window.setTimeout(() => setNews(null), newsDuration)
    return () => window.clearTimeout(t)
  }, [news])
  const steps = useMemo(() => buildSteps(def, statuses ?? {}, { messageArrived: arrived }), [def, statuses, arrived])
  const resumeAt = state.lastStep[channel]
  const resumedRef = useRef(false)
  const [resumed, setResumed] = useState(false)
  const exitRef = useRef(markExited)
  useEffect(() => {
    exitRef.current = markExited
  })

  // Resume: returning to a started setup lands on the active step, with a note.
  useEffect(() => {
    if (!ready || resumedRef.current) return
    resumedRef.current = true
    if (started && !connected) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResumed(true)
      track("channel_setup_resumed", { channel, step: resumeAt })
    }
  }, [ready, started, connected, channel, resumeAt])

  // Leaving mid-setup is an exit, measured so we can see who never returns.
  useEffect(() => () => exitRef.current(channel), [channel])

  // WhatsApp opens on its first step. Telegram first says what to have ready.
  const current = steps.find((s) => s.status === "in-progress") ?? (channel === "whatsapp" && !started ? { ...steps[0], status: "in-progress" as const } : undefined)
  const listed = steps.map((s) => (s.id === current?.id ? current : s))
  const stop = channel === "whatsapp" ? state.metaStop : null
  const atMeta = !connected && current?.id === "connect-meta"
  const quiet = atMeta || (!connected && current?.id === "details")
  const screens = def.steps.find((s) => s.id === "connect-meta")?.outside ?? []

  /** Forms wait a moment, as they would on a network, so the busy state is visible. */
  function finish(stepId: string, done: string, value?: string) {
    setNews(null)
    setBusy(true)
    window.setTimeout(() => {
      setBusy(false)
      completeStep(channel, stepId, value)
      setNews(done)
    }, 900)
  }

  function statusLine(): StatusLineProps {
    if (arrived) return { tone: "success", message: `Your message arrived, and ${state.agent.name} replied.` }
    if (news) return { tone: "success", message: news }
    if (connected)
      return {
        tone: "pending",
        message: "Listening for your message.",
        ...(firstLive && { actionLabel: "Prototype: send it", onAction: receiveFirstMessage }),
      }
    if (!started) return { message: "Missing something? Start anyway, your place is saved." }
    return { message: "Saved as you go. Leave any time." }
  }

  const hello = `Hello from ${company}! This chat is connected and ready.`
  const question = "Hi, are you open on Saturday?"

  function renderTask() {
    if (connected)
      return (
        <StepPanel
          step={{
            id: "first-message",
            title: "Send your first message",
            description: `Write from your own phone. It shows up in the Inbox, and ${state.agent.name} replies.`,
            status: "in-progress",
          }}
        >
          <FirstMessageStep
            link={sample.link}
            // A sample number may belong to someone, so the prototype's code holds plain text.
            qrValue="Sample code from the respond.io prototype. The real one opens the chat."
            hint={channel === "whatsapp" ? "A number cannot message itself, so use another one." : undefined}
            onOpenInbox={() => router.push("/inbox")}
          >
            {channel === "whatsapp" && <WhatsAppCosts />}
          </FirstMessageStep>
        </StepPanel>
      )
    if (!current)
      return (
        <StepPanel step={{ id: "ready", title: "Have these ready", description: "You will need them along the way.", status: "in-progress" }}>
          <Prerequisites items={def.prerequisites} onStart={() => startChannel(channel)} />
        </StepPanel>
      )
    return <StepPanel step={current}>{renderStep(current.id)}</StepPanel>
  }

  function renderStep(id: string) {
    const d = def.steps.find((s) => s.id === id)!
    if (id === "details")
      return (
        <BusinessDetailsForm
          company={state.account?.company ?? ""}
          website={state.profile.website}
          next="Next you need a Facebook login that manages your business, and a phone number that can receive a code."
          onSubmit={(v) => {
            setCompany(v.company)
            updateProfile({ website: v.website })
            startChannel(channel)
            completeStep(channel, id)
          }}
        />
      )
    if (id === "connect-meta")
      return (
        <MetaConnectStep screens={screens} stoppedAt={stop} openLabel={d.actionLabel} busy={busy} onOpen={() => setMetaOpen(true)}>
          {stop !== null && (
            <TestModeBanner
              title="Not ready for Meta yet?"
              description="Your AI Agent works without a channel."
              actionLabel="Open chat"
              onAction={() => setOpen(true)}
              className="hidden border-t px-0 pt-5 pb-0 sm:flex"
            />
          )}
        </MetaConnectStep>
      )
    if (d.outside)
      return (
        <OutsideStep
          place={d.externalWith ?? "the other app"}
          tasks={d.outside}
          openLabel={d.actionLabel}
          opened={opened === id}
          onOpen={() => {
            setOpened(id)
            window.open(botFather, "_blank", "noopener,noreferrer")
          }}
          onDone={() => {
            completeStep(channel, id)
            setNews("Done. On to the next step.")
          }}
        />
      )
    if (id === "paste-token") return <BotTokenForm busy={busy} onSubmit={() => finish(id, "Your bot is linked.", sample.address)} />
    return (
      <SendTestStep
        busy={busy}
        preview={{ to: address, text: hello }}
        onSend={() => finish(id, "Message sent.")}
        onSkip={d.optional ? () => skipStep(channel, id) : undefined}
      />
    )
  }

  if (!ready) return null

  const asked: PhoneMessage = { id: "q", from: "customer", text: question }
  const messages: PhoneMessage[] = arrived
    ? [asked, { id: "a", from: "business", text: agentReply(question, { ...state.agent, tone: "concise" }) }]
    : connected && channel === "telegram"
      ? [{ id: "ok", from: "business", text: hello }]
      : [asked]

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-page pt-6 pb-24 md:p-page-md md:pb-24">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <ChannelIcon brand={channel} size="lg" />
          <div className="flex min-w-0 flex-col gap-0.5">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {connected ? `${def.name} is connected` : `Connect ${def.name}`}
            </h1>
            <p className="text-muted-foreground">
              {connected
                ? (address ?? "Ready for messages")
                : resumed
                  ? "Welcome back. We kept your place."
                  : `${steps.length} steps, about ${def.estimate}`}
            </p>
          </div>
        </div>
        <VideoGuide
          channel={channel}
          title={def.video.title}
          duration={def.video.duration}
          note={`Made by respond.io in ${def.video.year}. Some screens may look different today.`}
          embedUrl={`https://www.youtube-nocookie.com/embed/${def.video.youtubeId}?autoplay=1&rel=0`}
          watchUrl={`https://www.youtube.com/watch?v=${def.video.youtubeId}`}
        />
      </div>
      <StepOverview steps={listed} label={`${def.name} setup steps`} />
      {channel === "whatsapp" && (
        <MetaWindow
          open={metaOpen}
          screens={screens}
          onFinish={() => {
            setMetaOpen(false)
            finish("connect-meta", "WhatsApp is connected.", sample.address)
          }}
          onStop={(screen) => {
            setMetaOpen(false)
            stopAtMeta(screen)
          }}
        />
      )}
      <SetupPanel
        status={
          quiet ? (
            // Nothing to see, the step shows it already. Screen readers still hear about Meta.
            <p role="status" className="sr-only">
              {!atMeta ? "" : busy ? "Linking your number." : stop !== null ? `You left Meta at step ${stop + 1}, ${screens[stop]}.` : ""}
            </p>
          ) : (
            <StatusLine {...statusLine()} />
          )
        }
        aside={
          <>
            <Artwork tone={channel} className="rounded-none" />
            <ChannelPhone channel={channel} businessName={company} address={address} messages={messages} typing={!connected} className="relative w-52" />
          </>
        }
      >
        {renderTask()}
      </SetupPanel>
    </div>
  )
}
