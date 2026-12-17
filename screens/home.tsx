"use client"

import { ArrowRightIcon, PlusIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { ReactNode } from "react"

import { ChannelIcon } from "@/components/brand-icons"
import { ConversationRow } from "@/components/conversation-list"
import { AgentAvatar, PersonAvatar } from "@/components/person-avatar"
import { InviteForm } from "@/components/path-card"
import { getStepProgress } from "@/components/step-list"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { agentReply, exampleAgent } from "@/lib/agent"
import { channels } from "@/lib/channels"
import { agentLabel, deriveSetup } from "@/lib/guide"
import { firstConversation, sampleConversations } from "@/lib/inbox-data"
import { useSetup } from "@/lib/setup-store"

function Panel({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-2.5">
      <div className="flex min-h-8 items-center justify-between gap-4">
        <h2 id={id} className="text-base font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

/** The everyday page, once setup is over: who wrote, which channels are live, who answers. */
export function HomeScreen() {
  const router = useRouter()
  const { state, chooseTakeover } = useSetup()
  const first = state.account?.name.split(" ")[0] ?? "there"
  const live = state.connected[0]
  const settingUp = getStepProgress(deriveSetup(state)).percent < 100
  const answering = state.replies === "agent" && state.agent
  const invited = state.takeover && state.takeover !== "you" ? state.takeover : undefined
  const me = state.account?.name ?? "You"

  const conversations = [
    ...(live && state.firstMessage
      ? [firstConversation({ name: state.account?.name ?? "You", channel: live, contact: "Your phone", reply: agentReply("Are you open on Saturday?", state.agent ?? exampleAgent), replies: state.replies, replied: state.agentAnswered })]
      : []),
    ...sampleConversations,
  ].slice(0, 7)

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-page pb-24 md:p-page-md md:pb-24">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold tracking-tight">Hello, {first}</h1>
          <p className="text-muted-foreground">
            {live ? `${state.account?.company} is live on ${state.connected.map((c) => channels[c].name).join(" and ")}.` : "Nothing is live yet. Connect a channel to see your own messages."}
          </p>
        </div>
        {settingUp && (
          <Button nativeButton={false} render={<Link href="/get-started" />}>
            Continue setup
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        )}
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <Panel
          id="home-latest"
          title={conversations[0].sample ? "Sample conversations" : "Latest conversations"}
          action={<Button variant="ghost" nativeButton={false} render={<Link href="/inbox" />}>Open Inbox</Button>}
        >
          <ul className="flex flex-col divide-y overflow-hidden rounded-surface border bg-card">
            {conversations.map((c) => (
              <li key={c.id}>
                <ConversationRow conversation={c} you={state.account?.name} onSelect={(id) => router.push(`/inbox?chat=${id}`)} />
              </li>
            ))}
          </ul>
        </Panel>

        <div className="flex flex-col gap-8">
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
            <Button variant="outline" className="sm:self-start" nativeButton={false} render={<Link href="/channels/connect" />}>
              <PlusIcon data-icon="inline-start" />
              Add a channel
            </Button>
          </Panel>
          <Panel id="home-agent" title="AI Agent">
            {state.agent ? (
              <div className="flex items-center gap-3">
                <AgentAvatar size="sm" />
                <span className="flex min-w-0 flex-col leading-snug">
                  <span className="truncate text-sm font-medium">{agentLabel(state)}</span>
                  <span className="text-sm text-muted-foreground">{answering ? "Answers new chats first" : "Draft"}</span>
                </span>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Nobody answers while you are away.</p>
            )}
            <Button variant="outline" className="sm:self-start" nativeButton={false} render={<Link href="/agent" />}>
              {answering ? "Edit and test" : state.agent ? "Finish your AI Agent" : "Create your AI Agent"}
            </Button>
          </Panel>
          <Panel id="home-team" title="Team">
            <ul className="flex flex-col gap-3">
              {[{ name: me, note: "You" }, ...(invited ? [{ name: invited, note: "Invited" }] : [])].map((p) => (
                <li key={p.name} className="flex items-center gap-3">
                  <PersonAvatar name={p.name} size="sm" />
                  <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.name}</span>
                  <span className="text-sm text-muted-foreground">{p.note}</span>
                </li>
              ))}
            </ul>
            {!invited && (
              <Dialog>
                <DialogTrigger render={<Button variant="outline" className="sm:self-start" />}>
                  <PlusIcon data-icon="inline-start" />
                  Invite a teammate
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Invite a teammate</DialogTitle>
                    <DialogDescription>They join the same Inbox and see every chat from the start.</DialogDescription>
                  </DialogHeader>
                  <InviteForm onInvite={chooseTakeover} />
                </DialogContent>
              </Dialog>
            )}
          </Panel>
        </div>
      </div>
    </div>
  )
}
