# Task 3: a second screen, built by AI from the instructions

**Screen.** [`screens/second-screen/invite-team.tsx`](../screens/second-screen/invite-team.tsx), shown at `/team`: the owner invites up to three colleagues after the first customer message.

**The question I wanted to answer.** Can an AI tool that knows nothing about this project build a correct screen from [`components.md`](components.md) alone?

**How I tested it.** A fresh Claude Code session worked in a separate folder that held only the instructions, the tokens, the components and the helper files they need. It could not see my other screens, the README or Storybook. It got one prompt and no follow-up.

## The prompt

One line came first, only to keep it in place: work inside this folder, open no other, and do not start a server, a browser or Storybook. Then, word for word:

```text
Build one new onboarding screen for respond.io: "Invite your team".

Your instructions are docs/components.md. Read it first and follow it. Use only the components and tokens it describes. Do not create a component, do not change an existing one, and do not write one-off styles. You may open a file in components/ to check its props. Do not look anywhere else for examples.

Who it is for
The owner of a small business. They have just connected WhatsApp and received their first customer message. They want colleagues to be able to answer too.

What the screen does
1. Asks for the email addresses of up to three colleagues. One is enough.
2. Asks what these colleagues will do. Reply to customers: they see and answer chats. Manage the workspace: they can also change channels and settings. One answer for everyone in this invite.
3. Sends the invites.
4. Lets the owner leave without inviting anyone.

States to cover
- Empty, when the screen opens
- Someone presses the main button too early, or an email address is not valid
- Sending
- Sending failed because of the connection. Nothing they typed is lost
- Sent: say who was invited and what happens next, with a way on to the Inbox

What to write
One file, screens/second-screen/invite-team.tsx, that exports:

  export interface InviteTeamScreenProps {
    /** Rejects when the invites could not be sent. */
    onSend: (invite: { emails: string[]; role: "reply" | "manage" }) => Promise<void>
    /** Leaves for the Inbox, with or without an invite. */
    onDone: () => void
  }
  export function InviteTeamScreen(props: InviteTeamScreenProps)

It must work on a phone and on a desktop, by keyboard, in light and dark.

When you are done, run "npx tsc --noEmit". Then list: the components you used, every place where docs/components.md was unclear or missing something, and anything you decided yourself.
```

## What came back

It used ChoiceGroup, ErrorWithRetry, StatusBanner, Card, Field, Input, Button and Spinner. It created no component, changed none, and used no one-off value. All five states were there, and it compiled. The untouched first version is in [`evidence/invite-team-first-version.txt`](evidence/invite-team-first-version.txt).

It also worked around things my components could not do. That was the useful part: most of the faults were mine, not its.

## What I corrected

**In the components**

1. **ChoiceGroup could not show an error.** It only outlined the answers, which breaks my own rule that state is never colour alone. The AI put a message under it that screen readers would not link to the question. ChoiceGroup now has an `error` prop.
2. **ChoiceGroup could not be switched off** while a form was sending. It looked active and ignored clicks. It now has `disabled`.
3. **ErrorWithRetry left its second button on during a retry.** Someone could press "Skip for now" while the invite was still going out. Both buttons are now off.

**In the screen**

4. **No way back.** Every page below another one has a back link, but my instructions did not say so. I added it to both.
5. **The fields sat too far apart.** The room kept for an error and the gap added up. You only see this on the screen, not in the code.
6. The two workarounds for ChoiceGroup are gone.
7. **On a phone, the floating help button covered "Send invites".** It is now hidden there. Channel setup can keep it, because the page goes on below the main button.

**In the prototype around it**

8. **An invite counted as progress with no channel connected**: 1 of 4, the same mistake I found in respond.io's checklist. The step now waits until the first message is in. The fault was there before this screen, and this screen made it visible.

**In the instructions**

9. Card had no example, and the padding rule contradicted the component.
10. Missing: how to build a task with one screen, how a finished task looks, how to mark optional fields, what to lock while sending, and where focus goes when a button disappears.

## What I checked

I read every line, then used the screen in the browser: pressed the button too early, went offline, retried and sent. Six tests in [`tests/screens/InviteTeam.stories.tsx`](../tests/screens/InviteTeam.stories.tsx) cover the same paths on desktop and phone, with accessibility checks in light and dark.

**Still an assumption:** that colleagues get an email with a link. "Reply" and "Manage" are simple stand-ins for respond.io's real roles.

## How AI was used in the rest of the project

Claude Code wrote the code for the whole prototype. I chose the problems, the flow and the limits, tried each version, and sent back what felt wrong. My first version of this task had no separate prompt: I asked for the Inbox in the middle of a long session, and it needed four new components. That did not test the instructions, so I did it again properly.
