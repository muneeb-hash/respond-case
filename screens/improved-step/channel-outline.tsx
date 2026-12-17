"use client"

import Link from "next/link"

import { BackLink } from "@/components/back-link"
import { ChannelIcon } from "@/components/brand-icons"
import { ChatPeek } from "@/components/chat-peek"
import { StatusBanner } from "@/components/status-banner"
import { Button } from "@/components/ui/button"
import { useBack } from "@/lib/back"
import { catalogById, type CatalogId } from "@/lib/channel-catalog"

/** Where the twelve channels without a built setup lead. It says so plainly instead of faking one. */
export function ChannelOutlineScreen({ channel }: { channel: CatalogId }) {
  const c = catalogById[channel]
  const back = useBack("/channels/connect")
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-page pb-24 md:p-page-md md:pb-24">
      <div className="flex flex-col gap-5">
        <BackLink {...back} />
        <div className="flex items-center gap-4">
          <ChannelIcon brand={c.id} size="lg" />
          <div className="flex min-w-0 flex-col gap-0.5">
            <h1 className="text-xl font-semibold tracking-tight">{c.name}</h1>
            <p className="text-muted-foreground">{c.description}</p>
          </div>
        </div>
      </div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="flex flex-col items-start gap-5">
          <StatusBanner variant="info" title="This setup is not part of the prototype" className="w-full">
            {c.name} would use the same screen: steps at the top, one task below. WhatsApp and Telegram are built in full.
          </StatusBanner>
          <div className="flex flex-wrap gap-2">
            <Button nativeButton={false} render={<Link href="/channels/whatsapp" />}>See WhatsApp setup</Button>
            <Button variant="outline" nativeButton={false} render={<Link href="/channels/telegram" />}>See Telegram setup</Button>
          </div>
        </div>
        <div className="rounded-surface bg-muted px-5 py-8">
          <ChatPeek channel={c.id} question={c.sample.question} answer={c.sample.answer} />
        </div>
      </div>
    </div>
  )
}
