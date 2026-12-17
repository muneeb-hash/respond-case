"use client"

import { ArrowUpRightIcon, CirclePlayIcon } from "lucide-react"

import { ChannelIcon, type Brand } from "@/components/brand-icons"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

export interface VideoGuideProps {
  channel: Brand
  title: string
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
export function VideoGuide({ channel, title, embedUrl, watchUrl, note, className }: VideoGuideProps) {
  return (
    <Dialog>
      <DialogTrigger
        data-slot="video-guide"
        render={<Button variant="ghost" className={cn("text-muted-foreground", className)} />}
      >
        <CirclePlayIcon data-icon="inline-start" />
        Watch the video
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {note && <DialogDescription>{note}</DialogDescription>}
        </DialogHeader>
        <div className="relative grid aspect-video w-full shrink-0 place-items-center overflow-hidden rounded-surface bg-muted">
          <span className="relative flex flex-col items-center gap-3">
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
        <Button variant="ghost" className="self-start" nativeButton={false} render={<a href={watchUrl} target="_blank" rel="noopener noreferrer" />}>
          Open on YouTube
          <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </DialogContent>
    </Dialog>
  )
}
