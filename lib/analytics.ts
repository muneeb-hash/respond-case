/**
 * Measurement plan (PostHog). Event names are final; transport is a stub.
 * Swap `send` for `posthog.capture(name, props)` when a key is available.
 * Success is channel_connected in the first session and first day, not checklist completion.
 */
export type AnalyticsEvent =
  | "channel_setup_started"
  | "channel_setup_exited"
  | "channel_setup_resumed"
  | "channel_connected"
  | "first_inbound_message_received"

export function track(name: AnalyticsEvent, props: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return
  const entry = { name, props, at: new Date().toISOString() }
  try {
    const key = "respond-case:events"
    const log = JSON.parse(window.sessionStorage.getItem(key) ?? "[]")
    log.push(entry)
    window.sessionStorage.setItem(key, JSON.stringify(log.slice(-50)))
  } catch {
    /* storage unavailable: ignore */
  }
  window.dispatchEvent(new CustomEvent("respond-case:event", { detail: entry }))
  if (process.env.NODE_ENV !== "production") console.debug("[analytics]", name, props)
}
