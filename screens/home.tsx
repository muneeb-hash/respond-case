"use client"

import { ArrowRightIcon, PlusIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { ReactNode } from "react"

import { ChannelIcon } from "@/components/brand-icons"
import { ConversationRow } from "@/components/conversation-list"
import { AgentAvatar } from "@/components/person-avatar"
import { getStepProgress } from "@/components/step-list"
import { Button } from "@/components/ui/button"
import { agentReply } from "@/lib/agent"
import { channels } from "@/lib/channels"
import { deriveGuide } from "@/lib/guide"
import { firstConversation, sampleConversations } from "@/lib/inbox-data"
import { useSetup } from "@/lib/setup-store"

function Panel({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4 rounded-panel border bg-card p-5 shadow-raised sm:p-6">
      <div className="flex min-h-8 items-center justify-between gap-4">
        <h2 id={id} className="font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

/** The everyday page, once setup is over: who wrote, which channels are live, who answers. */
export function HomeScreen() {
  const router = useRouter()
  const { state } = useSetup()
  const first = state.account?.name.split(" ")[0] ?? "there"
  const live = state.connected[0]
  const settingUp = getStepProgress(deriveGuide(state)).percent < 100
  const agent = state.agent.name || "Your AI Agent"

  const conversations = [
    ...(live && state.firstMessage
      ? [firstConversation({ name: state.account?.name ?? "You", channel: live, contact: "Your phone", reply: agentReply("Are you open on Saturday?", state.agent), replied: true })]
      : []),
    ...sampleConversations,
  ].slice(0, 5)

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-page pb-24 md:p-page-md md:pb-24">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Hello, {first}</h1>
          <p className="text-muted-foreground">
            {live ? `${state.account?.company} is live on ${state.connected.map((c) => channels[c].name).join(" and ")}.` : "Nothing is live yet. These are samples until you connect a channel."}
          </p>
        </div>
        {settingUp && (
          <Button nativeButton={false} render={<Link href="/get-started" />}>
            Continue setup
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        )}
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <Panel
          id="home-latest"
          title="Latest conversations"
          action={<Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/inbox" />}>Open Inbox</Button>}
        >
          <ul className="-mx-3 -mb-2 flex flex-col gap-0.5">
            {conversations.map((c) => (
              <li key={c.id}>
                <ConversationRow conversation={c} onSelect={(id) => router.push(`/inbox?chat=${id}`)} />
              </li>
            ))}
          </ul>
        </Panel>

        <div className="flex flex-col gap-5">
          <Panel id="home-channels" title="Channels">
            {live ? (
              <ul className="flex flex-col gap-3">
                {state.connected.map((c) => (
                  <li key={c} className="flex items-center gap-3">
                    <ChannelIcon brand={c} size="sm" />
                    <span className="flex min-w-0 flex-1 flex-col leading-snug">
                      <span className="text-sm font-medium">{channels[c].name}</span>
                      <span className="truncate text-sm text-muted-foreground">{state.address[c] ?? "Connected"}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-status-success-foreground">
                      <span aria-hidden className="size-2 rounded-pill bg-status-success" />
                      Live
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No channel is connected yet.</p>
            )}
            <Button variant="outline" size="sm" className="min-h-(--target-min) sm:min-h-0" nativeButton={false} render={<Link href="/channels/connect" />}>
              <PlusIcon data-icon="inline-start" />
              Add a channel
            </Button>
          </Panel>
          <Panel id="home-agent" title="AI Agent">
            <div className="flex items-center gap-3">
              <AgentAvatar size="sm" />
              <span className="flex min-w-0 flex-col leading-snug">
                <span className="truncate text-sm font-medium">{agent}</span>
                <span className="text-sm text-muted-foreground">{live ? "Answers first" : "Ready to test"}</span>
              </span>
            </div>
            <Button variant="outline" size="sm" className="min-h-(--target-min) sm:min-h-0" nativeButton={false} render={<Link href="/test-chat" />}>
              Edit and test
            </Button>
          </Panel>
        </div>
      </div>
    </div>
  )
}
