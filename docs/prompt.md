# Task 3: second onboarding screen, built with an AI tool

**Tool.** Claude Code, working in this repository.
**Screen.** `screens/second-screen/first-message.tsx`, shown at `/inbox`: the Inbox before and just after the first message.

## The prompts, as sent

The first version came from the project brief. Its Task 3 line, word for word:

> Build a second onboarding screen in `screens/second-screen/` with an AI tool, using only these components. Save the exact prompt and notes on corrections in `docs/prompt.md`.

I did not write a separate prompt for this screen. Claude Code chose the Inbox and its states from the rest of the brief.

The second version came from a request to redesign the whole prototype, because the first "just looks like a wireframe instead of like a great functional product".

## Corrections to the first version

1. It counted any in-progress step as half done, so the sidebar read 50% with one of four steps done. An in-progress step now counts only the fraction it reports.
2. The "Next steps" list on the Inbox showed an "Open Inbox" button.
3. "Still no message?" appeared the moment a channel connected.
4. The "Happens in Meta" badge was hard-coded, so Telegram steps said Meta. Steps now carry `externalWith`.
5. "Welcome back" appeared mid-session instead of only on return.
6. Analytics events fired twice in development, because they ran inside a state updater.

## Corrections during the redesign

1. The reply box looked disabled when it was only empty.
2. Choosing a different number after a failed code was a dead end. It now returns to the number step.
3. White text sat on pale parts of the artwork. The artwork gained a scrim.
4. Text faded in from invisible, so it was unreadable on slow frames. It now only slides.
5. Accessibility checks, once made to fail the tests, found weak contrast and a skipped heading level. Both are fixed.

## What the component set could not do

The first version needed nothing new. It also looked unfinished. A convincing inbox needed four components: ConversationList, ChatThread, MessageComposer and ContactPanel. They use the same tokens and have stories for their states.
