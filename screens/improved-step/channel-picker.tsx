"use client"

import { SearchIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { BackLink } from "@/components/back-link"
import { ChannelCard } from "@/components/channel-card"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { useBack } from "@/lib/back"
import { catalog, channelGroups, isBuilt, type CatalogChannel } from "@/lib/channel-catalog"
import { channels } from "@/lib/channels"
import { useSetup } from "@/lib/setup-store"

/** Every channel, in plain groups, with search on top. One card shape for all of them. */
export function ChannelPicker() {
  const router = useRouter()
  const { state } = useSetup()
  const back = useBack()
  const [query, setQuery] = useState("")

  const q = query.trim().toLowerCase()
  const results = catalog.filter((c) => !q || `${c.name} ${c.description} ${c.needs}`.toLowerCase().includes(q))
  const groups = channelGroups
    .map((g) => ({ ...g, items: results.filter((c) => c.group === g.id) }))
    .filter((g) => g.items.length > 0)

  function card(c: CatalogChannel) {
    const built = isBuilt(c.id) ? channels[c.id] : undefined
    const statuses = isBuilt(c.id) ? state.steps[c.id] : undefined
    return (
      <ChannelCard
        channel={c.id}
        name={c.name}
        description={c.description}
        badge={built?.badge}
        connected={isBuilt(c.id) && state.connected.includes(c.id)}
        address={isBuilt(c.id) ? state.address[c.id] : undefined}
        progress={built && statuses ? { done: built.steps.filter((s) => statuses[s.id] === "done").length, total: built.steps.length } : undefined}
        onSelect={() => router.push(`/channels/${c.id}`)}
      />
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-page pb-24 md:p-page-md md:pb-24">
      <div className="flex flex-col gap-5">
        <BackLink {...back} />
        <div className="flex flex-col gap-1.5">
          <h1 className="text-xl font-semibold tracking-tight">Connect a channel</h1>
          <p className="max-w-prose text-muted-foreground">Start with one. Every channel lands in the same Inbox.</p>
        </div>
        <InputGroup className="max-w-sm">
          <InputGroupInput type="search" aria-label="Search channels" placeholder="Search channels" value={query} onChange={(e) => setQuery(e.target.value)} />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <p className="sr-only" aria-live="polite">{q && `${results.length} channels found`}</p>
      </div>

      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`group-${g.id}`} className="flex flex-col gap-4">
          <h2 id={`group-${g.id}`} className="text-lg font-semibold tracking-tight">{g.label}</h2>
          <ul className="grid gap-4 sm:grid-cols-[repeat(auto-fill,minmax(15.5rem,1fr))]">
            {g.items.map((c) => <li key={c.id}>{card(c)}</li>)}
          </ul>
        </section>
      ))}

      {!groups.length && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No channel matches “{query.trim()}”</EmptyTitle>
            <EmptyDescription>A custom channel can connect any app that has an API.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" onClick={() => setQuery("")}>Show all channels</Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  )
}
