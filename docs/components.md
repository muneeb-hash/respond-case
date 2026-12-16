# Component documentation

Every component has a Storybook entry with all of its states, under Atoms (the smallest pieces, such as a button or a badge) or Molecules (atoms working together, such as the channel card). Values come from `tokens/tokens.css` only. Interactive components are keyboard operable, and every status is shown by an icon and text as well as colour.

Run `npm run storybook` to browse them.

## StepList

**Purpose.** A group of steps in a card: what they are for on the left, one row per step on the right. The Get started page shows two of them. Channel setup and sign-up show the same step data with StepOverview and StepPanel.

**When not to use.** For a single action, use a Button. For navigation between pages, use Tabs or the Sidebar.

**Props.**

| Prop | Type | Notes |
|---|---|---|
| `steps` | `Step[]` | `id`, `title`, `description?`, `status`, `visual?`, `external?`, `externalWith?`, `blockedReason?`, `actionLabel?`, `doneActionLabel?`, `estimate?`, `progress?`, `result?` |
| `title`, `description`, `icon` | | What the group is for. Without a title the rows take the full width |
| `summary` | `string?` | Defaults to "n of m done" |
| `primaryId` | `string \| null` | The step with the filled button. Defaults to the first open one. `null` when the main action is elsewhere on the page |
| `onAction` | `(id) => void` | The step's button |
| `onMarkComplete` | `(id) => void` | Manual fallback for external steps |
| `onSkip` | `(id) => void` | Adds "Skip for now" |

**States.** `not-started` and `in-progress` (dashed circle, lighter and darker), partly done (ring), `done` (tick), `blocked` (hourglass), `skipped` (minus).

**Rules.**
- Progress only counts real actions. `done` counts 1. `in-progress` counts 0 unless the step reports a `progress` fraction. Passive steps ("Got it") must not exist.
- One filled button per page.
- A step that happens outside the product sets `external` and `externalWith`. It then shows "I finished this in {app}" so people can move on when we cannot detect it.
- A `blocked` step always has a `blockedReason` that says what is being waited for.
- Skipped steps leave the total.

**Usage.**
```tsx
<StepList title="Account setup" icon={SettingsIcon} steps={steps} onAction={go} />
```

## Prerequisites

**Purpose.** Says what a person needs before step one. Plain information, with nothing to tick. It sits inside the SetupPanel.

**When not to use.** When nothing needs preparing. Do not use it as a general checklist; use StepList.

**Props.** `items` (`id`, `label`, `hint?`), `onStart`, `startLabel?`.

**States.** Several items, single item.

**Rules.** Never block people who are not ready. Never add checkboxes: the steps above are the only progress on the screen. Keep it to 5 items or fewer.

## StatusLine

**Purpose.** The one line where a panel reports its state. It always has the same height, so news changes the words and colour without moving the page.

**When not to use.** For a field error, put the cause under the field. For a page-level message outside a panel, use StatusBanner.

**Props.** `tone?`, `message`, `actionLabel?`, `onAction?`, `busy?`.

**States.** `neutral`, `pending`, `success`, `error`, busy.

**Rules.** One short sentence: it must fit two lines on a phone. One message at a time, the most useful first. Leave it out when the step already shows its own state, as WhatsApp's details and Meta steps do. Never show or hide it in the middle of a step.

## StatusBanner

**Purpose.** A persistent message about the state of something: info, pending, success, error.

**When not to use.** Inside channel setup, use StatusLine. For a field error, use the field's error text. For a failure that needs a retry, use ErrorWithRetry. For a one-second confirmation, use a toast.

**Props.** `variant`, `title`, `children?`, `actionLabel?`, `onAction?`, `onDismiss?`.

**States.** `info`, `pending` (spinner), `success`, `error`. Error uses `role="alert"`, the rest use `role="status"`.

**Rules.** Each variant has a different icon, so success and error never share a glyph. The title is one short sentence. Say what happens next.

## ErrorWithRetry

**Purpose.** A failure panel that states the cause and offers a retry.

**When not to use.** For validation inside a form, or when retrying cannot help and the person must do something else (use StatusBanner `error` with a next step).

**Props.** `title`, `cause`, `nextStep?`, `onRetry`, `retrying?`, `retryLabel?`, `secondaryLabel?`, `onSecondary?`.

**States.** Default, retrying (button shows a spinner and is disabled), with a secondary action.

**Rules.** `cause` is required. Never write "Something went wrong". Retrying must be possible without losing progress.

## TestModeBanner

**Purpose.** Shows that the AI Agent Test chat works with no channel connected.

**When not to use.** Once a channel is connected and the agent has been tried.

**Props.** `title?`, `description?`, `actionLabel?`, `onAction`, `tried?`.

**States.** Default, tried.

**Rules.** Place it only where people may be stuck, such as after closing Meta's window early. Elsewhere the floating button does this job. It does not replace the setup steps.

## Supporting components

These complete the product around the core ones. All have their states in Storybook.

| Component | Purpose | Rule to remember |
|---|---|---|
| StepOverview | All step names and progress across the top | The only place that lists or ticks the steps. Changes only between steps, never while someone answers. Narrow spaces show "Step 3 of 5" |
| SetupPanel | The frame around setup: task, optional status line, picture | Same size for every step, with or without the line. The main button stays on the bottom edge |
| StepPanel | The current step and its form | One at a time, inside a SetupPanel. Never lists the other steps |
| VideoGuide | An optional video, opened over the page | Say how long it is. Load the player only when asked |
| ChoiceGroup | Tappable answers to one question, one or several | Say the limit before people reach it |
| WorkspacePreview | The workspace filling in during sign-up | Changes when a step is finished, and keeps its size |
| OutsideStep | A step in someone else's product | List what happens there before the person leaves |
| BusinessDetailsForm, BotTokenForm, SendTestStep | The work inside a setup step | Say which part is wrong, not just that it is wrong |
| MetaConnectStep | The step that happens in Meta's window | List what is in there. If it closes early, mark where, and keep the same button |
| FirstMessageStep, QrCode | Scan, write, and watch the first message arrive | Phones get the link only. The code stays dark on white in both themes |
| WhatsAppCosts | Meta's prices and limits | One press away, never on top of the success message |
| MetaWindow | Stands in for Meta's window | Prototype only. Never copy Meta's login |
| ChannelCard | One channel: logo, name, what it does, one button | One shape for every channel. A badge such as "Quickest" goes on one card only |
| ChatPeek | One question and its answer, inside a banner | Never crop it |
| AgentLauncher, AgentChatPanel | Floating button and the AI Agent chat it opens | Hide the button on screens with their own message box |
| ChannelPhone | What the customer sees, updating during setup | A preview, never the only place for information |
| ConversationList, ConversationRow | Who wrote, from where, and who needs a person | Sample chats always carry the "Sample" label |
| ChatThread, MessageComposer | One conversation and the reply box | AI replies are tinted and labelled "AI" |
| ContactPanel | Who this is and what happened so far | Facts only from the conversation |
| FirstRunPrompt | The banner with the one thing to do next | Never two on one screen. Keep it short so the steps stay in view |
| SignupForm | Three-field sign-up | Pressing the button too early goes to the first empty field and outlines it. No hint text under the button |
| AppSidebar | Get started, pages, channels, account | Leave out `setup` when it is over: the item folds away |
| AppTopbar | Logo, search and help across the app | Nothing here that leads nowhere |
| AppSearch | Jumps to any page or channel | Also opens with ⌘K or Ctrl K |
| AccountMenu | Business, person, trial, theme, help | The trial is a quiet line, never a banner |
| ProgressRing | Progress in the space of an icon | Becomes a tick at 100. Label it unless the words beside it say the progress |
| PersonAvatar, AgentAvatar | Illustrated people and the AI Agent | No stock photos |
| ChannelIcon, Logo | Channel and product marks | Channel colours only on channel marks. `compact` is the mark alone |
| Artwork, HeroScene | The brand picture, painted in CSS | Decorative. Use `scrim` behind white text |
| ProgressBar | Token-driven bar | Needs a label |
| DemoControls | Switches for slow or rare states | Prototype only |

The shadcn primitives in `components/ui/` are the base of both levels. Single elements are Atoms. The ones that combine several, such as Card, Field and Dialog, are Molecules.

## Tokens

`tokens/tokens.css` holds colour, type, radius, shadow, motion, progress and the artwork palette, in light and dark. Components use the Tailwind utilities mapped to them, for example `bg-status-success-subtle` or `rounded-panel`.

Not tokens: ordinary layout classes (spacing, widths), the proportions of the phone, and the four colours in Google's logo.
