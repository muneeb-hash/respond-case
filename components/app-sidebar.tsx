"use client"

import { BotIcon, HomeIcon, InboxIcon, MessagesSquareIcon, type LucideIcon } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

import { ChannelIcon, Logo, type Brand } from "@/components/brand-icons"
import { ProgressRing } from "@/components/progress-ring"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

export interface SidebarChannel {
  id: Brand
  name: string
  state: "connected" | "in-progress"
}

export interface AppSidebarProps {
  pathname: string
  /** Setup progress. Leave it out once setup is over: "Get started" folds away. */
  setup?: { percent: number; done: number; total: number }
  unreadInbox?: number
  channels?: SidebarChannel[]
  /** The account menu, at the bottom. */
  account: ReactNode
}

interface NavItem {
  href: string
  match: string
  label: string
  icon: LucideIcon
}

const groups: NavItem[][] = [
  [
    { href: "/home", match: "/home", label: "Home", icon: HomeIcon },
    { href: "/inbox", match: "/inbox", label: "Inbox", icon: InboxIcon },
  ],
  [
    { href: "/channels/connect", match: "/channels", label: "Channels", icon: MessagesSquareIcon },
    { href: "/test-chat", match: "/test-chat", label: "AI Agent", icon: BotIcon },
  ],
]

const item = "h-9 gap-3 rounded-control px-2.5 font-medium data-active:font-semibold max-md:h-11 [&_svg]:size-4.5"

export function AppSidebar({ pathname, setup, unreadInbox, channels = [], account }: AppSidebarProps) {
  const { setOpenMobile } = useSidebar()
  const close = () => setOpenMobile(false)
  const isActive = (match: string) => pathname === match || pathname.startsWith(`${match}/`)
  return (
    <Sidebar variant="inset" className="md:top-(--topbar-height) md:h-[calc(100svh-var(--topbar-height))] md:pt-0">
      <SidebarHeader className="px-4 pt-5 pb-1 md:hidden">
        <Logo compact />
      </SidebarHeader>
      <SidebarContent className="gap-3 pt-1">
        {/* Folds away when setup is over, so the rest of the menu slides up instead of jumping. */}
        <div
          inert={!setup}
          aria-hidden={!setup || undefined}
          className={cn(
            "-mb-3 grid shrink-0 transition-[grid-template-rows,opacity,margin] duration-500 ease-(--ease-out-expo)",
            setup ? "mb-0 grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <SidebarGroup>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    className={cn(item, "[&_svg]:size-4.5")}
                    isActive={isActive("/get-started")}
                    render={<Link href="/get-started" onClick={close} />}
                  >
                    <ProgressRing value={setup?.percent ?? 100} />
                    <span className="flex-1">Get started</span>
                    {setup && (
                      <span className="text-xs font-normal text-muted-foreground tabular-nums">
                        {setup.done}/{setup.total}
                        <span className="sr-only"> steps done</span>
                      </span>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          </div>
        </div>
        {groups.map((items) => (
          <SidebarGroup key={items[0].href}>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {items.map((n) => (
                  <SidebarMenuItem key={n.href}>
                    <SidebarMenuButton className={item} isActive={isActive(n.match)} render={<Link href={n.href} onClick={close} />}>
                      <n.icon />
                      <span>{n.label}</span>
                    </SidebarMenuButton>
                    {n.href === "/inbox" && unreadInbox ? (
                      <SidebarMenuBadge className="top-2 bg-primary text-primary-foreground peer-hover/menu-button:text-primary-foreground peer-data-active/menu-button:text-primary-foreground max-md:top-3">
                        {unreadInbox}
                      </SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
        {channels.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel className="px-2.5">Your channels</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {channels.map((c) => (
                  <SidebarMenuItem key={c.id}>
                    <SidebarMenuButton className={cn(item, "[&_svg]:size-2.5")} render={<Link href={`/channels/${c.id}`} onClick={close} />}>
                      <ChannelIcon brand={c.id} size="xs" />
                      <span className="flex-1">{c.name}</span>
                      <span className="text-xs font-normal text-muted-foreground">{c.state === "connected" ? "Live" : "Setting up"}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
      <SidebarFooter>{account}</SidebarFooter>
    </Sidebar>
  )
}
