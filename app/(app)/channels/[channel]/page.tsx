import { notFound } from "next/navigation"

import { catalog, isBuilt, type CatalogId } from "@/lib/channel-catalog"
import { ChannelOutlineScreen } from "@/screens/improved-step/channel-outline"

export const dynamicParams = false

/** WhatsApp and Telegram have their own routes with the full setup. */
export function generateStaticParams() {
  return catalog.filter((c) => !isBuilt(c.id)).map((c) => ({ channel: c.id }))
}

export default async function Page({ params }: { params: Promise<{ channel: string }> }) {
  const { channel } = await params
  if (!catalog.some((c) => c.id === channel)) notFound()
  return <ChannelOutlineScreen channel={channel as CatalogId} />
}
