"use client"

import { AgentChatPanel } from "@/components/agent-chat-panel"
import { Artwork } from "@/components/artwork"
import { AgentAvatar } from "@/components/person-avatar"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { AgentTone } from "@/lib/agent"
import { useAgentChat } from "@/lib/agent-chat"
import { starterQuestions } from "@/lib/onboarding"
import { useSetup } from "@/lib/setup-store"

/** Edit the agent on the left, question it on the right. The next answer uses the new settings. */
export function AgentScreen() {
  const { state, updateAgent } = useSetup()
  const { messages, typing, ask, clear } = useAgentChat()
  const agent = state.agent

  return (
    <div className="flex min-h-full flex-col-reverse lg:h-full lg:min-h-0 lg:flex-row">
      <div className="flex flex-col gap-8 p-page py-8 md:p-page-md lg:w-96 lg:shrink-0 lg:overflow-y-auto xl:w-[26rem]">
        <div className="flex items-center gap-4">
          <AgentAvatar size="lg" />
          <div className="flex flex-col gap-0.5">
            <h1 className="text-2xl font-semibold tracking-tight">{agent.name || "Your AI Agent"}</h1>
            <p className="text-sm text-muted-foreground">Changes apply to the next reply.</p>
          </div>
        </div>
        <FieldGroup className="gap-6">
          <Field>
            <FieldLabel htmlFor="agent-name">Name</FieldLabel>
            <Input id="agent-name" value={agent.name} onChange={(e) => updateAgent({ name: e.target.value })} />
          </Field>
          <Field>
            <FieldLabel id="agent-tone">Tone</FieldLabel>
            <ToggleGroup
              aria-labelledby="agent-tone"
              variant="outline"
              size="lg"
              value={[agent.tone]}
              onValueChange={(v) => v[0] && updateAgent({ tone: v[0] as AgentTone })}
            >
              <ToggleGroupItem value="friendly">Friendly</ToggleGroupItem>
              <ToggleGroupItem value="concise">Concise</ToggleGroupItem>
              <ToggleGroupItem value="formal">Formal</ToggleGroupItem>
            </ToggleGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="agent-hours">Opening hours</FieldLabel>
            <Input id="agent-hours" value={agent.hours} onChange={(e) => updateAgent({ hours: e.target.value })} />
            <FieldDescription>Ask “are you open?” to hear this in an answer.</FieldDescription>
          </Field>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="agent-handover">Hand over when unsure</FieldLabel>
              <FieldDescription>Passes refunds and unknown questions to a person.</FieldDescription>
            </FieldContent>
            <Switch id="agent-handover" checked={agent.handover} onCheckedChange={(v) => updateAgent({ handover: v })} />
          </Field>
        </FieldGroup>
      </div>

      <section aria-label="Test chat" className="relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-6 lg:m-3 lg:rounded-surface">
        <Artwork tone="dawn" />
        <AgentChatPanel
          agentName={agent.name}
          messages={messages}
          typing={typing}
          starters={starterQuestions(state.profile)}
          onAsk={ask}
          onClear={clear}
          className="relative h-[34rem] w-full max-w-lg rounded-panel shadow-device lg:h-full lg:max-h-[42rem]"
        />
      </section>
    </div>
  )
}
