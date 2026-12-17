import { useState, type CSSProperties } from "react"
import { expect, fn, waitFor } from "storybook/test"

import { AccountMenu } from "@/components/account-menu"
import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import preview from "../../.storybook/preview"

const account = (workspace: string) => (
  <AccountMenu workspace={workspace} userName="Maya Chen" userEmail="maya@tideandclay.co" trialDaysLeft={7} theme="light" onThemeChange={fn()} helpHref="https://respond.io/help" />
)

const meta = preview.meta({
  component: AppSidebar,
  args: { pathname: "/get-started", setup: { percent: 25, done: 1, total: 4 }, account: account("Tide & Clay") },
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "App navigation. Get started comes first and its ring fills as setup moves on. When setup is over it folds away and Home is the first item. Every group of pages has a name." } },
  },
  decorators: [
    (Story) => (
      <SidebarProvider className="flex-col bg-sidebar" style={{ "--sidebar-width": "var(--nav-width)" } as CSSProperties}>
        <div className="flex h-(--topbar-height) items-center px-4"><SidebarTrigger aria-label="Toggle menu" className="md:hidden" /></div>
        <div className="flex flex-1">
          <Story />
          <SidebarInset className="border p-6 text-sm text-muted-foreground md:mt-0!">Page content</SidebarInset>
        </div>
      </SidebarProvider>
    ),
  ],
})

export const GetStarted = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Workspace")).toBeVisible()
    await expect(canvas.getByText("Manage")).toBeVisible()
  },
})
export const HalfWay = meta.story({
  args: { pathname: "/channels/whatsapp", setup: { percent: 58, done: 2, total: 4 }, channels: [{ id: "whatsapp", name: "WhatsApp", state: "in-progress" }, { id: "telegram", name: "Telegram", state: "connected" }] },
})
export const JustFinished = meta.story({ args: { setup: { percent: 100, done: 4, total: 4 } } })
export const SetupOver = meta.story({
  args: { pathname: "/home", setup: undefined, channels: [{ id: "whatsapp", name: "WhatsApp", state: "connected" }] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("link", { name: /Get started/ })).toBeNull()
    await expect(canvas.getByRole("link", { name: "Home" })).toBeVisible()
  },
})
export const WithUnreadInbox = meta.story({ args: { pathname: "/inbox", unreadInbox: 3 } })
export const LongNames = meta.story({ args: { account: account("Northwind Traders International Holdings") } })
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })

/** Fills up step by step, then folds away. */
export const FillsThenLeaves = meta.story({
  render: function Render(args) {
    const [done, setDone] = useState(1)
    return (
      <>
        <AppSidebar {...args} setup={done > 4 ? undefined : { percent: done * 25, done, total: 4 }} />
        <Button className="fixed top-20 right-8 z-10" onClick={() => setDone((d) => (d > 4 ? 1 : d + 1))}>{done > 4 ? "Again" : "Next step"}</Button>
      </>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole("button", { name: "Next step" })
    for (let i = 0; i < 3; i++) await userEvent.click(next)
    await expect(canvas.getByRole("link", { name: /Get started 4\/4/ })).toBeVisible()
    await userEvent.click(next)
    await waitFor(() => expect(canvas.queryByRole("link", { name: /Get started/ })).toBeNull())
  },
})
