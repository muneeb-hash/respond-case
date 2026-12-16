"use client"

import { ChevronsUpDownIcon, CircleHelpIcon, MoonIcon, SunIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export interface AccountMenuProps {
  workspace: string
  userName: string
  userEmail: string
  trialDaysLeft?: number
  theme: "light" | "dark"
  onThemeChange: (theme: "light" | "dark") => void
  helpHref: string
  className?: string
}

/** Two letters for the business: "Tide & Clay" is TC. */
export function initials(name: string) {
  const words = name.match(/[\p{L}\p{N}]+/gu) ?? []
  return ((words[0]?.[0] ?? "") + (words[1]?.[0] ?? words[0]?.[1] ?? "")).toUpperCase()
}

/** Which business this is, at the foot of the sidebar. It opens the person, the theme and help. */
export function AccountMenu({ workspace, userName, userEmail, trialDaysLeft, theme, onThemeChange, helpHref, className }: AccountMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        data-slot="account-menu"
        className={cn(
          "flex w-full items-center gap-2.5 rounded-control p-2 text-left text-sm transition-colors outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring data-popup-open:bg-sidebar-accent",
          className
        )}
      >
        <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-pill bg-ink text-[0.6875rem] font-semibold text-ink-foreground dark:ring-1 dark:ring-border">
          {initials(workspace)}
        </span>
        <span className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="truncate font-semibold text-foreground">
            <span className="sr-only">Account: </span>
            {workspace}
          </span>
          {typeof trialDaysLeft === "number" && (
            <span className="truncate text-xs text-muted-foreground">{trialDaysLeft} days left in trial</span>
          )}
        </span>
        <ChevronsUpDownIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" sideOffset={6} className="min-w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5">
            <span className="truncate text-sm font-semibold text-foreground">{userName}</span>
            <span className="truncate font-normal">{userEmail}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup aria-label="Theme" value={theme} onValueChange={(v) => onThemeChange(v as "light" | "dark")}>
          <DropdownMenuRadioItem value="light">
            <SunIcon />
            Light
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">
            <MoonIcon />
            Dark
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<a href={helpHref} target="_blank" rel="noreferrer" />}>
          <CircleHelpIcon />
          Help center
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
