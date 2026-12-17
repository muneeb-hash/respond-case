"use client"

import { useRouter } from "next/navigation"

import { useBack } from "@/lib/back"
import { useSetup } from "@/lib/setup-store"
import { InviteTeamScreen } from "@/screens/second-screen/invite-team"

export default function Page() {
  const router = useRouter()
  const back = useBack()
  const { chooseTakeover } = useSetup()
  return (
    <InviteTeamScreen
      back={back}
      onDone={() => router.push("/inbox")}
      // Prototype: nothing is sent. It fails for real when the browser is offline.
      onSend={async ({ emails }) => {
        await new Promise((done) => setTimeout(done, 900))
        if (!navigator.onLine) throw new Error("offline")
        chooseTakeover(emails[0])
      }}
    />
  )
}
