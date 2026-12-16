import { FirstMessageScreen } from "@/screens/second-screen/first-message"

/** `?chat=` opens one conversation, for links from Home. */
export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { chat } = await searchParams
  const id = typeof chat === "string" ? chat : undefined
  return <FirstMessageScreen key={id} chatId={id} />
}
