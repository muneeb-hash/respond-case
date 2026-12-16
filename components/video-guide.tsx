"use client"

import { ArrowUpRightIcon, PlayIcon } from "lucide-react"

import { Artwork } from "@/components/artwork"
import { brandColor, ChannelIcon, type Brand } from "@/components/brand-icons"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

export interface VideoGuideProps {
  channel: Brand
  title: string
  /** Shown before anyone presses play, e.g. "1:09". */
  duration: string
  /** The player. It loads only after the button is pressed. */
  embedUrl: string
  /** The same video on its own page, in case the player is blocked. */
  watchUrl: string
  note?: string
  className?: string
}

/**
 * An optional video for people who would rather watch. It opens over the page,
 * so the setup underneath keeps its place, and nothing loads until it is asked for.
 */
export function VideoGuide({ channel, title, duration, embedUrl, watchUrl, note, className }: VideoGuideProps) {
  return (
    <Dialog>
      <DialogTrigger
        data-slot="video-guide"
        className={cn(
          "group flex shrink-0 items-center gap-3 rounded-surface bg-card p-1.5 pr-4 text-left shadow-raised ring-1 ring-border transition-shadow outline-none hover:shadow-float focus-visible:ring-3 focus-visible:ring-ring/50",
          className
        )}
      >
        <span aria-hidden className="relative grid h-12 w-20 shrink-0 place-items-center overflow-hidden rounded-control">
          <Artwork tint={brandColor(channel)} still />
          <span className="relative grid size-7 place-items-center rounded-pill bg-chat-surface text-chat-text shadow-float transition-transform duration-300 group-hover:scale-110">
            <PlayIcon className="ml-0.5 size-3.5 fill-current" />
          </span>
        </span>
        <span className="flex flex-col leading-snug">
          <span className="text-sm font-semibold">Watch how it works</span>
          <span className="text-sm text-muted-foreground tabular-nums">{duration} video</span>
        </span>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {note && <DialogDescription>{note}</DialogDescription>}
        </DialogHeader>
        <div className="relative grid aspect-video w-full shrink-0 place-items-center overflow-hidden rounded-surface">
          <Artwork tint={brandColor(channel)} still />
          <span className="relative flex flex-col items-center gap-3 text-chat-text">
            <ChannelIcon brand={channel} size="lg" />
            <Spinner />
          </span>
          <iframe
            src={embedUrl}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full"
          />
        </div>
        <Button variant="ghost" size="sm" className="self-start" nativeButton={false} render={<a href={watchUrl} target="_blank" rel="noopener noreferrer" />}>
          Open on YouTube
          <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </DialogContent>
    </Dialog>
  )
}
