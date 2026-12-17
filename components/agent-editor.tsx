"use client"

import { FileTextIcon, GlobeIcon, UploadIcon, XIcon } from "lucide-react"
import { useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { agentSkills, type AgentConfig, type AgentTone, type KnowledgeSource } from "@/lib/agent"
import { cn } from "@/lib/utils"

/** "tideandclay.co/faq" and full addresses both count. */
function cleanLink(value: string) {
  const bare = value.trim().replace(/^https?:\/\//, "").replace(/\/$/, "")
  return /^[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/.test(bare) ? bare : null
}

function SourcesField({ sources, onChange }: { sources: KnowledgeSource[]; onChange: (s: KnowledgeSource[]) => void }) {
  const [link, setLink] = useState("")
  const [error, setError] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  const add = (more: KnowledgeSource[]) => onChange([...sources, ...more.filter((m) => !sources.some((s) => s.name === m.name))])
  function addLink() {
    const name = cleanLink(link)
    if (!name) return setError(true)
    add([{ kind: "link", name }])
    setLink("")
  }
  return (
    <Field data-invalid={error || undefined}>
      <FieldLabel htmlFor="agent-link">Your website or help pages</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id="agent-link"
          inputMode="url"
          placeholder="yourshop.com/faq"
          value={link}
          aria-invalid={error || undefined}
          onChange={(e) => {
            setLink(e.target.value)
            setError(false)
          }}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return
            e.preventDefault()
            addLink()
          }}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary" size="sm" onClick={addLink}>Add</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <div className="min-h-5">{error && <FieldError>Add a web address, like yourshop.com.</FieldError>}</div>
      <input
        ref={file}
        type="file"
        multiple
        accept=".pdf,.txt,.md,.csv,.docx,.pptx"
        aria-label="Choose files"
        className="hidden"
        onChange={(e) => {
          add([...(e.target.files ?? [])].map((f) => ({ kind: "file", name: f.name })))
          e.target.value = ""
        }}
      />
      <Button variant="outline" className="w-fit!" onClick={() => file.current?.click()}>
        <UploadIcon data-icon="inline-start" />
        Upload a file
      </Button>
      {sources.length > 0 && (
        <ul aria-label="What it has learned from" className="mt-2 flex flex-col divide-y rounded-control border">
          {sources.map((s) => (
            <li key={s.name} className="flex min-h-10 items-center gap-2.5 pr-1 pl-3 text-sm">
              {s.kind === "link" ? <GlobeIcon aria-hidden className="size-4 text-muted-foreground" /> : <FileTextIcon aria-hidden className="size-4 text-muted-foreground" />}
              <span className="min-w-0 flex-1 truncate">{s.name}</span>
              <Button variant="ghost" size="icon" aria-label={`Remove ${s.name}`} onClick={() => onChange(sources.filter((x) => x !== s))}>
                <XIcon />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Field>
  )
}

export interface AgentEditorProps {
  agent: AgentConfig
  onChange: (patch: Partial<AgentConfig>) => void
  className?: string
}

/**
 * Everything about an agent in three questions: how it talks, what it does,
 * what it knows. A template answers all three, so each one is there to change
 * and none has to be filled in.
 */
export function AgentEditor({ agent, onChange, className }: AgentEditorProps) {
  return (
    <Tabs data-slot="agent-editor" defaultValue="talks" className={cn("gap-6", className)}>
      <TabsList className="w-full">
        <TabsTrigger value="talks">How it talks</TabsTrigger>
        <TabsTrigger value="does">What it does</TabsTrigger>
        <TabsTrigger value="knows">What it knows</TabsTrigger>
      </TabsList>
      <TabsContent value="talks">
        <FieldGroup className="gap-6">
          <Field>
            <FieldLabel htmlFor="agent-name">Name</FieldLabel>
            <Input id="agent-name" placeholder="For example, Mia" value={agent.name} onChange={(e) => onChange({ name: e.target.value })} />
            <FieldDescription>Your team sees this name in the Inbox.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel id="agent-tone">Tone</FieldLabel>
            <ToggleGroup aria-labelledby="agent-tone" variant="outline" size="lg" value={[agent.tone]} onValueChange={(v) => v[0] && onChange({ tone: v[0] as AgentTone })}>
              <ToggleGroupItem value="friendly">Friendly</ToggleGroupItem>
              <ToggleGroupItem value="concise">Concise</ToggleGroupItem>
              <ToggleGroupItem value="formal">Formal</ToggleGroupItem>
            </ToggleGroup>
          </Field>
        </FieldGroup>
      </TabsContent>
      <TabsContent value="does">
        <FieldGroup className="gap-6">
          <Field>
            <FieldLabel htmlFor="agent-job">Instructions</FieldLabel>
            <Textarea id="agent-job" rows={6} placeholder="Tell it what to do, as you would tell a new colleague." value={agent.job} onChange={(e) => onChange({ job: e.target.value })} />
          </Field>
          {agentSkills.map((s) => (
            <Field key={s.id} orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor={`agent-${s.id}`}>{s.label}</FieldLabel>
                <FieldDescription>{s.description}</FieldDescription>
              </FieldContent>
              <Switch id={`agent-${s.id}`} checked={agent.skills[s.id]} onCheckedChange={(v) => onChange({ skills: { ...agent.skills, [s.id]: v } })} />
            </Field>
          ))}
        </FieldGroup>
      </TabsContent>
      <TabsContent value="knows">
        <FieldGroup className="gap-6">
          <Field>
            <FieldLabel htmlFor="agent-hours">Opening hours</FieldLabel>
            <Input id="agent-hours" value={agent.hours} onChange={(e) => onChange({ hours: e.target.value })} />
          </Field>
          <SourcesField sources={agent.sources} onChange={(sources) => onChange({ sources })} />
        </FieldGroup>
      </TabsContent>
    </Tabs>
  )
}
