import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { Artwork } from "@/components/artwork"
import { Logo } from "@/components/brand-icons"
import { Button } from "@/components/ui/button"
import { ScreenLinks } from "@/app/screen-links"

export default function Page() {
  return (
    <main className="grid min-h-svh bg-background lg:grid-cols-2">
      <div className="relative m-3 flex flex-col justify-between gap-16 overflow-hidden rounded-panel p-8 text-chat-surface sm:p-12">
        <Artwork tone="dawn" scrim="top" />
        <Logo className="relative [&_svg]:text-chat-surface" />
        <div className="relative flex flex-col items-start gap-8 lg:mb-[28vh]">
          <div className="flex flex-col gap-4">
            <h1 className="max-w-[14ch] text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">From sign-up to first message</h1>
            <p className="max-w-[44ch] leading-relaxed">
              A design concept for respond.io onboarding. Not an official product. No real accounts are connected.
            </p>
          </div>
          <Button size="lg" variant="inverse" nativeButton={false} render={<Link href="/signup" />}>
            Start at sign-up
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
      <nav aria-label="Screens" className="flex flex-col justify-center p-page py-10 md:p-12">
        <h2 className="pb-4 text-lg font-semibold">Or jump to a screen</h2>
        <ul className="flex flex-col divide-y">
          <ScreenLinks />
        </ul>
      </nav>
    </main>
  )
}
