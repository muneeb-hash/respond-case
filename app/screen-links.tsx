"use client"

import { ArrowRightIcon } from "lucide-react"
import Link from "next/link"

import { useSetup } from "@/lib/setup-store"

const links = [
  { href: "/signup", title: "Sign up", note: "Account, then three short steps.", demo: false },
  { href: "/get-started", title: "Get started", note: "One path from WhatsApp to your AI Agent and your team." },
  { href: "/channels/connect", title: "Channels", note: "All 14, with yours at the top." },
  { href: "/channels/whatsapp", title: "Connect WhatsApp", note: "The deepest fix: every step in view, your place saved, and a clear way back from Meta." },
  { href: "/channels/telegram", title: "Connect Telegram", note: "The same parts on the short path." },
  { href: "/agent", title: "AI Agent", note: "Start from a template, change it, test it, publish it." },
  { href: "/inbox", title: "Inbox", note: "Before, during and after the first message." },
  { href: "/team", title: "Invite your team", note: "Task 3: built by an AI tool from the component instructions." },
  { href: "/home", title: "Home", note: "Where people land once setup is over." },
]

/** Jump links for reviewers. They open with a demo account, so no screen redirects to sign-up. */
export function ScreenLinks() {
  const { ensureDemoAccount } = useSetup()
  return links.map((l) => (
    <li key={l.href}>
      <Link
        href={l.href}
        onClick={l.demo === false ? undefined : ensureDemoAccount}
        className="group flex items-center justify-between gap-6 rounded-control py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="flex flex-col gap-0.5">
          <span className="font-semibold group-hover:text-link">{l.title}</span>
          <span className="text-sm text-muted-foreground">{l.note}</span>
        </span>
        <ArrowRightIcon aria-hidden className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-link" />
      </Link>
    </li>
  ))
}
