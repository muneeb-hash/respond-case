"use client"

import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"

import { BackLink } from "@/components/back-link"
import { ChannelIcon } from "@/components/brand-icons"
import { HelpLinks } from "@/components/help-links"
import { MetaWindow } from "@/components/meta-window"
import { NumberStep } from "@/components/number-step"
import { Prerequisites, type Prerequisite } from "@/components/prerequisites"
import { SetupPanel } from "@/components/setup-panel"
import { StatusLine, type StatusLineProps } from "@/components/status-line"
import { BotTokenForm, BusinessDetailsForm, FirstMessageStep, MetaConnectStep, OutsideStep, SendTestStep } from "@/components/step-forms"
import { StepOverview } from "@/components/step-overview"
import { StepPanel } from "@/components/step-panel"
import { VideoGuide } from "@/components/video-guide"
import { WhatsAppCosts } from "@/components/whatsapp-costs"
import { useBack } from "@/lib/back"
import { track } from "@/lib/analytics"
import { buildSteps, channels, type ChannelId } from "@/lib/channels"
import { useSetup } from "@/lib/setup-store"
import { numberAnswer } from "@/lib/whatsapp-number"

const botFather = "https://t.me/BotFather"

/** Sample addresses. The number would come back from Meta, the name from Telegram. */
const samples = {
  whatsapp: { address: "+60 12 345 6789", link: "wa.me/60123456789" },
  /** Meta's free number, for someone without one. */
  test: { address: "+1 555 010 0199", link: "wa.me/15550100199" },
  telegram: { address: "@your_first_bot", link: "t.me/your_first_bot" },
}

const support = "https://respond.io/contact"

/** Long enough to read that it worked before the Inbox opens. */
const handOff = 1800

/** How long a "done" message stays before the line goes back to what is still going on. */
const newsDuration = 5000

/**
 * Improved channel connection step.
 * Steps once, at the top. Below them one panel that never changes size: the
 * current task, its button on the bottom edge, and a status line that carries
 * successes, waits and reminders without moving anything. WhatsApp's steps
 * before it is connected have no line: they already show where things stand. Errors appear under
 * the field they belong to. A video is one press away for people who prefer it.
 */
export function ChannelSetupScreen({ channel }: { channel: ChannelId }) {
  const router = useRouter()
  const {
    state, ready, startChannel, completeStep, skipStep, reopenStep, chooseNumber, stopAtMeta, setCompany, updateProfile, receiveFirstMessage, markExited,
  } = useSetup()
  const back = useBack("/channels/connect")
  const def = channels[channel]
  const statuses = state.steps[channel]
  const started = Boolean(statuses && Object.keys(statuses).length > 0)
  const connected = state.connected.includes(channel)
  const address = state.address[channel]
  const number = channel === "whatsapp" ? numberAnswer(state.numberKind) : undefined
  const testNumber = number?.id === "none"
  const sample = samples[testNumber ? "test" : channel]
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
  const exitRef = useRef(markExited)
  useEffect(() => {
    exitRef.current = markExited
  })

  // Resume: returning to a started setup lands on the active step.
  useEffect(() => {
    if (!ready || resumedRef.current) return
    resumedRef.current = true
    if (started && !connected) {
      track("channel_setup_resumed", { channel, step: resumeAt })
    }
  }, [ready, started, connected, channel, resumeAt])

  // Leaving mid-setup is an exit, measured so we can see who never returns.
  useEffect(() => () => exitRef.current(channel), [channel])

  // Setup opens on its first step, and counts as started at the first answer.
  const current = steps.find((s) => s.status === "in-progress") ?? (!started ? { ...steps[0], status: "in-progress" as const } : undefined)
  const listed = steps.map((s) => (s.id === current?.id ? current : s))
  const stop = channel === "whatsapp" ? state.metaStop : null
  const atMeta = !connected && current?.id === "connect-meta"
  const quiet = channel === "whatsapp" && !connected
  // Meta's third screen depends on the number someone has.
  const screens = (def.steps.find((s) => s.id === "connect-meta")?.outside ?? []).map((s, i) => (i === 2 && number ? number.metaScreen : s))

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

  /** The message is in, so the next step is where it landed. */
  function arrive() {
    receiveFirstMessage()
    window.setTimeout(() => router.push("/inbox"), handOff)
  }

  function statusLine(): StatusLineProps {
    if (arrived) return { tone: "success", message: "Your message arrived. It is in your Inbox." }
    if (news) return { tone: "success", message: news }
    if (connected)
      return {
        tone: "pending",
        message: "Listening for your message.",
        ...(firstLive && { actionLabel: "Prototype: send it", onAction: arrive }),
      }
    return { message: "Saved as you go. Leave any time." }
  }

  const hello = `Hello from ${company}! This chat is connected and ready.`

  function renderTask() {
    if (connected)
      return (
        <StepPanel
          step={{
            id: "first-message",
            title: "Send your first message",
            description: "Write from your own phone, as a customer would. The Inbox opens when it arrives.",
            status: "in-progress",
          }}
        >
          <FirstMessageStep
            link={sample.link}
            // A sample number may belong to someone, so the prototype's code holds plain text.
            qrValue="Sample code from the respond.io prototype. The real one opens the chat."
            hint={testNumber ? "This is Meta's test number. Add your own before you share it with customers." : undefined}
            onOpenInbox={() => router.push("/inbox")}
          >
            {channel === "whatsapp" && <WhatsAppCosts />}
          </FirstMessageStep>
        </StepPanel>
      )
    if (!current) return null
    return <StepPanel step={current}>{renderStep(current.id)}</StepPanel>
  }

  function renderStep(id: string) {
    const d = def.steps.find((s) => s.id === id)!
    if (id === "number")
      return (
        <NumberStep
          defaultValue={state.numberKind}
          onContinue={(kind) => {
            if (!started) startChannel(channel)
            chooseNumber(kind)
            completeStep(channel, id)
          }}
          onUseTelegram={() => router.push("/channels/telegram")}
        />
      )
    if (id === "details")
      return (
        <BusinessDetailsForm
          company={state.account?.company ?? ""}
          website={state.profile.website}
          legalName={state.profile.legalName}
          officialAddress={state.profile.officialAddress}
          onBack={() => reopenStep(channel, "number")}
          onSubmit={({ company: name, ...rest }) => {
            setCompany(name)
            updateProfile(rest)
            completeStep(channel, id)
          }}
        />
      )
    if (id === "connect-meta")
      return (
        <MetaConnectStep screens={screens} stoppedAt={stop} openLabel={d.actionLabel} busy={busy} onOpen={() => setMetaOpen(true)} />
      )
    if (d.outside)
      return (
        <OutsideStep
          place={d.externalWith ?? "the other app"}
          tasks={d.outside}
          openLabel={d.actionLabel}
          opened={opened === id}
          onOpen={() => {
            if (!started) startChannel(channel)
            setOpened(id)
            window.open(botFather, "_blank", "noopener,noreferrer")
          }}
          onDone={() => {
            if (!started) startChannel(channel)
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

  /** What this step needs, so nobody has to go looking for it halfway. */
  function needs(): Prerequisite[] {
    if (connected && channel === "telegram") return [{ id: "phone", label: "Telegram on your phone", hint: "Write as a customer would." }]
    if (connected) return [{ id: "phone", label: "Another phone with WhatsApp", hint: "A number cannot message itself." }]
    if (number && current?.id !== "number") return number.ready.map((label) => ({ id: label, label }))
    return def.prerequisites
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-page md:px-page-md roomy:gap-8 roomy:py-6">
      <div className="flex flex-col gap-4 roomy:gap-5">
        <BackLink {...back} className="-mb-2 self-start" />
        <h1 className="flex items-center gap-3 text-2xl leading-tight font-semibold tracking-tight">
          <ChannelIcon brand={channel} size="sm" />
          {connected ? `${def.name} is connected` : `Connect ${def.name}`}
        </h1>
        <StepOverview steps={listed} label={`${def.name} setup steps`} />
      </div>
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
            <Prerequisites items={needs()} />
            <HelpLinks
              guideHref={def.guideHref}
              supportHref={support}
              video={
                <VideoGuide
                  channel={channel}
                  title={def.video.title}
                  note={`Made by respond.io in ${def.video.year}. Some screens may look different today.`}
                  embedUrl={`https://www.youtube-nocookie.com/embed/${def.video.youtubeId}?autoplay=1&rel=0`}
                  watchUrl={`https://www.youtube.com/watch?v=${def.video.youtubeId}`}
                />
              }
            />
          </>
        }
      >
        {renderTask()}
      </SetupPanel>
    </div>
  )
}
