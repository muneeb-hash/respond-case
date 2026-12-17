"use client"

import { BotIcon, HomeIcon, InboxIcon, ListChecksIcon, MessagesSquareIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

import { AccountMenu } from "@/components/account-menu"
import { AppSearch } from "@/components/app-search"
import { AppSidebar, type SidebarChannel } from "@/components/app-sidebar"
import { AppTopbar } from "@/components/app-topbar"
import { ChannelIcon } from "@/components/brand-icons"
import { ChatPanel } from "@/components/chat-panel"
import { DemoControls } from "@/components/demo-controls"
import { HelpLauncher } from "@/components/help-launcher"
import { HelperAvatar } from "@/components/person-avatar"
import { getStepProgress } from "@/components/step-list"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { avaStarters } from "@/lib/ava"
import { BackProvider } from "@/lib/back"
import { catalog } from "@/lib/channel-catalog"
import { channels, type ChannelId } from "@/lib/channels"
import { deriveSetup } from "@/lib/guide"
import { HelpChatProvider, useHelpChat } from "@/lib/help-chat"
import { useSetup, type Account } from "@/lib/setup-store"
import { cn } from "@/lib/utils"

const help = "https://respond.io/help"

const pages = [
  { id: "/get-started", label: "Get started", icon: <ListChecksIcon />, keywords: ["setup", "guide", "onboarding"] },
  { id: "/home", label: "Home", icon: <HomeIcon /> },
  { id: "/inbox", label: "Inbox", icon: <InboxIcon />, keywords: ["messages", "conversations", "chats"] },
  { id: "/channels/connect", label: "Channels", icon: <MessagesSquareIcon />, keywords: ["connect"] },
  { id: "/agent", label: "AI Agent", icon: <BotIcon />, keywords: ["bot", "template", "test chat"] },
]

/** These screens have their own message box in the bottom corner, so the floating button would cover it. */
const withoutLauncher = ["/inbox", "/agent"]

function FloatingHelp({ pathname, className }: { pathname: string; className?: string }) {
  const { state } = useSetup()
  const { messages, typing, ask, clear, open, setOpen } = useHelpChat()
  return (
    <HelpLauncher open={open} onOpenChange={setOpen} className={cn("absolute right-4 bottom-4 z-20 md:right-6 md:bottom-6", className)}>
      <ChatPanel
        agentName="Ava"
        avatar={(size) => <HelperAvatar size={size} />}
        title="Ask Ava"
        description="Help from respond.io"
        prompt="Stuck on something? Ask me."
        userName={state.account?.name}
        messages={messages}
        typing={typing}
        starters={avaStarters(pathname)}
        onAsk={ask}
        onClear={clear}
        className="h-full"
      />
    </HelpLauncher>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter()
  const { state, ready, ensureDemoAccount } = useSetup()
  const hadAccount = useRef(false)

  useEffect(() => {
    if (!ready) return
    if (state.account) {
      hadAccount.current = true
      if (!state.onboarded) router.replace("/welcome")
    } else if (hadAccount.current) router.replace("/signup")
    // Prototype: a direct link from the README opens its screen with a sample account.
    else ensureDemoAccount()
  }, [ready, state.account, state.onboarded, ensureDemoAccount, router])

  if (!ready || !state.account || !state.onboarded) return null
  return (
    <HelpChatProvider>
      <BackProvider>
        <Frame account={state.account}>{children}</Frame>
      </BackProvider>
    </HelpChatProvider>
  )
}

function Frame({ account, children }: { account: Account; children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const { state, receiveFirstMessage, reset } = useSetup()

  const guide = getStepProgress(deriveSetup(state))
  // The guide stays until someone says they are finished. It never leaves on its own in the middle of something.
  const guideGone = state.guideClosed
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
              trialDaysLeft={7}
              theme={resolvedTheme === "dark" ? "dark" : "light"}
              onThemeChange={setTheme}
              helpHref={help}
            />
          }
        />
        <SidebarInset className="relative h-[calc(100svh-var(--topbar-height))] min-w-0 overflow-hidden bg-background md:mt-0! md:h-[calc(100svh-var(--topbar-height)-(--spacing(2)))] md:border md:peer-data-[variant=inset]:rounded-surface">
          {/* relative: keeps visually hidden labels inside the scroll area. */}
          <div className="relative min-h-0 flex-1 overflow-y-auto">{children}</div>
          {!withoutLauncher.some((p) => pathname.startsWith(p)) && (
            // On phones the button would cover the main button of a form.
            <FloatingHelp pathname={pathname} className={pathname === "/team" ? "max-sm:hidden" : undefined} />
          )}
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
