"use client"

import { ArrowRightIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { InviteForm } from "@/components/path-card"
import { StepList } from "@/components/step-list"
import { StepPeek } from "@/components/step-peek"
import { TryItDialog } from "@/components/try-it-dialog"
import { Button } from "@/components/ui/button"
import { channels } from "@/lib/channels"
import { deriveSetup, finishedLine, nextStep, startedChannel, type SetupStepId } from "@/lib/guide"
import { useSetup } from "@/lib/setup-store"

/**
 * The setup guide: one calm column, four steps, one of them open. The steps
 * follow one customer, from the app they write in to the teammate who takes
 * over, so every step uses what the one before it made.
 */
export function GetStartedScreen() {
  const router = useRouter()
  const { state, receiveTestMessage, answerWithoutAgent, chooseTakeover, closeGuide } = useSetup()
  const [trying, setTrying] = useState(false)
  const first = state.account?.name.split(" ")[0] ?? "there"
  const live = state.connected[0]
  const started = live ? undefined : startedChannel(state)
  const next = nextStep(state)

  const lead: Record<SetupStepId, string> = {
    connect: "Four steps, from your first message to a team that answers it.",
    "first-message": `${channels[live ?? "whatsapp"].name} is connected. Now see it work.`,
    agent: "Your first message is in. Now decide who answers the next one.",
    teammate: "Customers can write and get an answer. Last, the person who takes over.",
  }

  function act(id: string) {
    if (id === "connect") router.push(live ? "/channels/connect" : `/channels/${started ?? "whatsapp"}`)
    else if (id === "first-message") router.push("/inbox")
    else if (id === "agent") router.push("/agent")
    else chooseTakeover(null)
  }

  const steps = deriveSetup(state).map((s) => ({
    ...s,
    visual: <StepPeek moment={s.id} channel={live ?? started} />,
    content: s.id === "teammate" ? <InviteForm onInvite={chooseTakeover} onSkip={() => chooseTakeover("you")} /> : undefined,
  }))

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 p-page pt-10 pb-24 md:p-page-md md:pt-16 md:pb-24">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">{next ? (state.firstMessage ? `You are live, ${first}` : `Let's get you set up, ${first}`) : `All set, ${first}`}</h1>
        <p className="text-lg text-muted-foreground text-pretty">
          {next ? lead[next] : finishedLine(state)}
        </p>
      </header>
      <div className="flex animate-rise flex-col gap-4">
        <StepList steps={steps} onAction={act} onAlternative={(id) => (id === "connect" ? router.push("/channels/connect") : answerWithoutAgent())} />
        {!next && (
          <Button
            size="lg"
            className="self-start max-sm:min-h-(--target-min) max-sm:w-full"
            onClick={() => {
              closeGuide()
              router.push("/home")
            }}
          >
            Go to Home
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        )}
        {!live && (
          <p className="flex flex-wrap items-center gap-x-1 px-4 text-muted-foreground sm:px-6">
            {state.testMessage ? "Your test message is in the Inbox." : "Not ready to connect?"}
            <Button variant="link" className="px-1 max-sm:min-h-(--target-min)" onClick={() => (state.testMessage ? router.push("/inbox") : setTrying(true))}>
              {state.testMessage ? "Open it" : "Try it with our test number"}
            </Button>
          </p>
        )}
      </div>
      <TryItDialog
        open={trying}
        onOpenChange={setTrying}
        // The prototype's code holds plain text, so nobody writes to a stranger.
        qrValue="Sample code from the respond.io prototype. The real one opens a chat with a shared test number."
        onArrive={() => {
          receiveTestMessage()
          router.push("/inbox")
        }}
      />
    </div>
  )
}
