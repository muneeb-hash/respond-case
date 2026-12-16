"use client"

import { BotIcon, HomeIcon, InboxIcon, ListChecksIcon, MessagesSquareIcon, SlidersHorizontalIcon } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState, type CSSProperties, type ReactNode } from "react"

import { AccountMenu } from "@/components/account-menu"
import { AgentChatPanel } from "@/components/agent-chat-panel"
import { AgentLauncher } from "@/components/agent-launcher"
import { AppSearch } from "@/components/app-search"
import { AppSidebar, type SidebarChannel } from "@/components/app-sidebar"
import { AppTopbar } from "@/components/app-topbar"
import { ChannelIcon } from "@/components/brand-icons"
import { DemoControls } from "@/components/demo-controls"
import { getStepProgress } from "@/components/step-list"
import { Button } from "@/components/ui/button"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AgentChatProvider, useAgentChat } from "@/lib/agent-chat"
import { catalog } from "@/lib/channel-catalog"
import { channels, type ChannelId } from "@/lib/channels"
import { deriveGuide } from "@/lib/guide"
import { starterQuestions } from "@/lib/onboarding"
import { useSetup, type Account } from "@/lib/setup-store"
import { cn } from "@/lib/utils"

const help = "https://respond.io/help"

const pages = [
  { id: "/get-started", label: "Get started", icon: <ListChecksIcon />, keywords: ["setup", "guide", "onboarding"] },
  { id: "/home", label: "Home", icon: <HomeIcon /> },
  { id: "/inbox", label: "Inbox", icon: <InboxIcon />, keywords: ["messages", "conversations", "chats"] },
  { id: "/channels/connect", label: "Channels", icon: <MessagesSquareIcon />, keywords: ["connect"] },
  { id: "/test-chat", label: "AI Agent", icon: <BotIcon />, keywords: ["bot", "test chat"] },
]

/** How long the full ring stays before "Get started" folds away. */
const celebration = 2600

/** These screens have their own message box in the bottom corner, so the floating button would cover it. */
const withoutLauncher = ["/inbox", "/test-chat"]

function FloatingAgent({ className }: { className?: string }) {
  const { state } = useSetup()
  const { messages, typing, ask, clear, open, setOpen } = useAgentChat()
  return (
    <AgentLauncher agentName={state.agent.name} open={open} onOpenChange={setOpen} className={cn("absolute right-4 bottom-4 z-20 md:right-6 md:bottom-6", className)}>
      <AgentChatPanel
        agentName={state.agent.name}
        messages={messages}
        typing={typing}
        starters={starterQuestions(state.profile)}
        onAsk={ask}
        onClear={clear}
        className="h-full"
        actions={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="AI Agent settings"
            nativeButton={false}
            render={<Link href="/test-chat" onClick={() => setOpen(false)} />}
          >
            <SlidersHorizontalIcon />
          </Button>
        }
      />
    </AgentLauncher>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter()
  const { state, ready } = useSetup()

  useEffect(() => {
    if (!ready) return
    if (!state.account) router.replace("/signup")
    else if (!state.onboarded) router.replace("/welcome")
  }, [ready, state.account, state.onboarded, router])

  if (!ready || !state.account || !state.onboarded) return null
  return (
    <AgentChatProvider>
      <Frame account={state.account}>{children}</Frame>
    </AgentChatProvider>
  )
}

function Frame({ account, children }: { account: Account; children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const { state, receiveFirstMessage, reset } = useSetup()

  const guide = getStepProgress(deriveGuide(state))
  const complete = guide.percent === 100
  // Finished on an earlier visit: the guide is not there at all. Finished now: it fills up first, then goes.
  const [guideGone, setGuideGone] = useState(complete)
  useEffect(() => {
    if (!complete || guideGone) return
    const t = window.setTimeout(() => setGuideGone(true), celebration)
    return () => window.clearTimeout(t)
  }, [complete, guideGone])

  // Only from the guide itself. Someone reading their first message in the Inbox stays there.
  useEffect(() => {
    if (guideGone && pathname === "/get-started") router.replace("/home")
  }, [guideGone, pathname, router])

  const sidebarChannels: SidebarChannel[] = (Object.keys(channels) as ChannelId[])
    .filter((c) => state.connected.includes(c) || state.steps[c])
    .map((c) => ({ id: c, name: channels[c].name, state: state.connected.includes(c) ? "connected" : "in-progress" }))

  const searchGroups = [
    { label: "Pages", items: pages.filter((p) => !guideGone || p.id !== "/get-started") },
    {
      label: "Channels",
      items: catalog.map((c) => ({
        id: `/channels/${c.id}`,
        label: c.name,
        icon: <ChannelIcon brand={c.id} size="xs" />,
        detail: sidebarChannels.find((s) => s.id === c.id) && (state.connected.some((x) => x === c.id) ? "Live" : "Setting up"),
      })),
    },
  ]

  return (
    <SidebarProvider className="flex-col bg-sidebar" style={{ "--sidebar-width": "var(--nav-width)" } as CSSProperties}>
      <AppTopbar homeHref={guideGone ? "/home" : "/get-started"} search={<AppSearch groups={searchGroups} onSelect={(href) => router.push(href)} />}>
        <Button variant="ghost" size="sm" className="max-md:hidden" nativeButton={false} render={<a href={help} target="_blank" rel="noreferrer" />}>
          Help
        </Button>
        <DemoControls
          controls={[
            {
              label: "First customer message arrives",
              onClick: () => {
                receiveFirstMessage()
                router.push("/inbox")
              },
              disabled: state.connected.length === 0 || state.firstMessage,
            },
            { label: "Start over from sign-up", onClick: reset },
          ]}
        />
      </AppTopbar>
      <div className="flex min-h-0 flex-1">
        <AppSidebar
          pathname={pathname}
          setup={guideGone ? undefined : guide}
          channels={sidebarChannels}
          account={
            <AccountMenu
              workspace={account.company || account.name}
              userName={account.name}
              userEmail={account.email}
              trialDaysLeft={14}
              theme={resolvedTheme === "dark" ? "dark" : "light"}
              onThemeChange={setTheme}
              helpHref={help}
            />
          }
        />
        <SidebarInset className="relative h-[calc(100svh-var(--topbar-height))] min-w-0 overflow-hidden bg-background md:mt-0! md:h-[calc(100svh-var(--topbar-height)-(--spacing(2)))] md:border md:peer-data-[variant=inset]:rounded-panel">
          {/* relative: keeps visually hidden labels inside the scroll area. */}
          <div className="relative min-h-0 flex-1 overflow-y-auto">{children}</div>
          {!withoutLauncher.some((p) => pathname.startsWith(p)) && (
            // On phones the button would cover the main button of the setup steps.
            <FloatingAgent className={/^\/channels\/(?!connect)/.test(pathname) ? "max-sm:hidden" : undefined} />
          )}
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
