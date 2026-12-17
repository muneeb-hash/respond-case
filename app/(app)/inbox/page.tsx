import { InboxScreen } from "@/screens/inbox"

/** `?chat=` opens one conversation, for links from Home. */
export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { chat } = await searchParams
  const id = typeof chat === "string" ? chat : undefined
  return <InboxScreen key={id} chatId={id} />
}
