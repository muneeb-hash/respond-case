"use client"

import { useRouter } from "next/navigation"
import { useCallback, useState } from "react"

import { AgentEditor } from "@/components/agent-editor"
import { BackLink } from "@/components/back-link"
import { ChatPanel } from "@/components/chat-panel"
import { AgentAvatar } from "@/components/person-avatar"
import { TemplatePicker } from "@/components/template-picker"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { agentTemplates, agentTurn, suggestedTemplate, type AgentConfig } from "@/lib/agent"
import { useBack } from "@/lib/back"
import { starterQuestions } from "@/lib/onboarding"
import { useSetup } from "@/lib/setup-store"
import { useScriptedChat } from "@/lib/use-scripted-chat"

/** The business's own AI Agent: pick a starting point, make it yours, try it, publish it. */
export function AgentScreen() {
  const { state, startAgent } = useSetup()
  const back = useBack()
  const [choosing, setChoosing] = useState(false)
  if (state.agent && !choosing) return <Workbench agent={state.agent} onChangeTemplate={() => setChoosing(true)} />
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-page pb-24 md:p-page-md md:pb-24">
      <BackLink {...back} />
      <header className="flex max-w-xl flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">Create your AI Agent</h1>
        <p className="text-lg text-pretty text-muted-foreground">It answers your customers first, day and night. Pick the one that sounds like your business. You can change everything.</p>
      </header>
      <TemplatePicker
        className="animate-rise"
        templates={agentTemplates}
        suggested={suggestedTemplate(state.profile.reasons)}
        onPick={(id) => {
          // Coming back to the same template keeps what was already changed.
          if (id !== state.agent?.template) startAgent(id)
          setChoosing(false)
        }}
      />
    </div>
  )
}

function Workbench({ agent, onChangeTemplate }: { agent: AgentConfig; onChangeTemplate: () => void }) {
  const router = useRouter()
  const back = useBack()
  const { state, updateAgent, publishAgent } = useSetup()
  const answer = useCallback((q: string) => agentTurn(q, agent), [agent])
  const { messages, typing, ask, clear } = useScriptedChat(answer)
  const published = state.replies === "agent"
  const name = agent.name.trim()
  // An agent needs a name and something to do. A template brings both.
  const missing = !name ? "Give it a name to publish" : !agent.job.trim() ? "Tell it what to do to publish" : undefined

  function publish() {
    publishAgent()
    // Straight to the chat that is waiting for an answer, or back to the guide.
    if (!state.guideClosed) router.push(state.firstMessage ? "/inbox" : "/get-started")
  }

  return (
    <div className="flex min-h-full flex-col lg:h-full lg:min-h-0">
      <header className="sticky top-0 z-10 flex min-h-16 shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b bg-background px-4 py-2 md:px-6">
        {published ? <BackLink compact {...back} /> : <BackLink compact label="Templates" onClick={onChangeTemplate} />}
        <Separator orientation="vertical" className="my-auto h-5! max-sm:hidden" />
        <span className="max-sm:hidden">
          <AgentAvatar />
        </span>
        <h1 className="min-w-0 truncate text-lg font-semibold tracking-tight">{name || "New AI Agent"}</h1>
        <Badge variant="secondary">{published ? "Live" : "Draft"}</Badge>
        {published ? (
          <p className="ml-auto text-sm text-muted-foreground max-sm:hidden">Changes are saved as you make them</p>
        ) : (
          <>
            <p id="agent-missing" className="ml-auto text-sm text-muted-foreground max-sm:order-last max-sm:w-full max-sm:empty:hidden">{missing}</p>
            <Button size="lg" className="max-sm:ml-auto max-sm:min-h-(--target-min)" disabled={Boolean(missing)} aria-describedby="agent-missing" onClick={publish}>
              Publish
            </Button>
          </>
        )}
      </header>
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <section aria-label="Settings" className="p-page py-6 md:p-page-md lg:w-104 lg:shrink-0 lg:overflow-y-auto lg:p-6">
          <AgentEditor agent={agent} onChange={updateAgent} />
        </section>
        <section aria-label="Test chat" className="flex flex-1 items-center justify-center bg-muted p-3 sm:p-6 lg:border-l">
          <ChatPanel
            agentName={name || "Your agent"}
            avatar={(size) => <AgentAvatar size={size} />}
            title={`Try ${name || "your agent"}`}
            description="Customers never see this"
            prompt="Ask what a customer would ask."
            userName={state.account?.name}
            messages={messages}
            typing={typing}
            starters={starterQuestions(state.profile)}
            onAsk={ask}
            onClear={clear}
            className="h-(--chat-panel-height) w-full max-w-lg rounded-surface border lg:h-full lg:max-h-(--chat-panel-height-max)"
          />
        </section>
      </div>
    </div>
  )
}
