"use client"

import { useRouter } from "next/navigation"

import { Logo } from "@/components/brand-icons"
import { HeroScene } from "@/components/hero-scene"
import { SignupForm } from "@/components/signup-form"
import { demoAccount, useSetup, type Account } from "@/lib/setup-store"

export default function Page() {
  const router = useRouter()
  const { signUp } = useSetup()
  const enter = (a: Account) => {
    signUp(a)
    router.push("/welcome")
  }
  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <main className="flex flex-col px-page py-6 md:px-page-md">
        <Logo />
        <div className="mx-auto flex w-full max-w-narrow flex-1 flex-col justify-center gap-8 py-10">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold tracking-tight">Create your account</h1>
            <p className="text-muted-foreground">Then three short steps, and you are in.</p>
          </div>
          <SignupForm
            onSubmit={(v) => enter({ name: v.name.trim(), email: v.email, company: "" })}
            // Prototype: stands in for the Google account picker.
            onGoogle={() => enter(demoAccount)}
          />
        </div>
      </main>
      <HeroScene className="m-3 hidden lg:flex" />
    </div>
  )
}
