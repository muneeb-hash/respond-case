"use client"

import { SearchIcon } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"

import { CommandDialog, Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import { cn } from "@/lib/utils"

export interface SearchItem {
  id: string
  label: string
  /** Shown after the label, e.g. "Connected". */
  detail?: string
  icon: ReactNode
  /** Other words people may type. */
  keywords?: string[]
}

export interface AppSearchProps {
  groups: { label: string; items: SearchItem[] }[]
  onSelect: (id: string) => void
  className?: string
}

const isMac = () => typeof navigator !== "undefined" && /Mac|iP/.test(navigator.platform)

/** The field in the top bar. It opens a list that jumps to any page or channel, also with ⌘K or Ctrl K. */
export function AppSearch({ groups, onSelect, className }: AppSearchProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return
      e.preventDefault()
      setOpen((o) => !o)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <>
      <button
        type="button"
        data-slot="app-search"
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        onClick={() => setOpen(true)}
        className={cn(
          "flex size-10 items-center justify-center gap-2.5 rounded-control text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 md:h-9 md:w-full md:justify-start md:border md:border-input md:bg-card md:px-3 md:hover:border-muted-foreground/50",
          className
        )}
      >
        <SearchIcon aria-hidden className="size-4.5 md:size-4" />
        <span className="max-md:sr-only">Search</span>
        <Kbd aria-hidden className="ml-auto hidden bg-transparent md:inline-flex">{isMac() ? "⌘ K" : "Ctrl K"}</Kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search" description="Find a page or a channel.">
        <Command label="Search">
          <CommandInput placeholder="Find a page or a channel" />
          <CommandEmpty>Nothing matches that. Try “inbox” or “WhatsApp”.</CommandEmpty>
          {/* An empty list box is an error for screen readers, so it goes when nothing matches. */}
          <CommandList className="not-has-[[cmdk-item]]:hidden">
            {groups.map((g) => (
              <CommandGroup key={g.label} heading={g.label}>
                {g.items.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={item.label}
                    keywords={item.keywords}
                    onSelect={() => {
                      setOpen(false)
                      onSelect(item.id)
                    }}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                    {item.detail && <span className="ml-auto text-muted-foreground">{item.detail}</span>}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
