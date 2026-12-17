# Component instructions

Read this file before you build or change a screen. It is written for people and for AI coding tools. It should be all you need; if it is not, say what was missing.

The seven core components have a page each in Storybook (`npm run storybook`), with every state and its code. Those pages read their text from this file, so there is one set of instructions. The atoms are there too.

## General rules

**Components**

1. **A new screen uses existing components only.** Do not write a new component, and do not restyle an existing one. If nothing fits, stop and ask for a change (see Task 3 in the [README](../README.md)).
2. Look in this order: the seven core components, then the supporting ones, then the atoms.
3. On a component, `className` is for its place in the layout: width, margin, alignment. Never for its colour, type, corners or padding.
4. Text, headings and layout boxes may be plain HTML with the classes below.

**Spacing.** Use `gap`, `p` and `m` utilities. One unit is `--space-1`, 4px. No arbitrary values such as `p-[13px]`, and no `space-y`.

| Between | Use |
|---|---|
| A title and its text | `gap-1` or `gap-2` |
| Items in one group, such as two buttons | `gap-2` |
| Fields in a form, parts of a card | `gap-4` or `gap-5` |
| Sections of a screen | `gap-6` or `gap-8` |
| Inside a card | `p-card` |
| The edge of a page | `p-page md:p-page-md` |

**Colour.** Use names that say what a colour is for. No hex values, no Tailwind palette such as `bg-blue-500`, and no `dark:`: every token already has a dark value.

| For | Use |
|---|---|
| Text | `text-foreground`, or `text-muted-foreground` for the second line |
| Surfaces | `bg-background` for the page, `bg-card` for what sits on it, `bg-muted` for a quiet area |
| Lines | `border` or `ring-1 ring-border` |
| The main action | Comes from Button. Do not paint your own |
| State | Comes from StatusBanner, ErrorWithRetry or Badge. Do not paint your own |

**Type.** `text-xs` 12px for meta, `text-sm` 13px for lists and buttons, `text-base` 14px for reading, `text-lg` 16px for section titles, `text-xl` 20px for page titles. `text-2xl` 28px is for the first screens of onboarding only. Titles are `font-semibold tracking-tight`. Nothing in between.

**Corners.** `rounded-control` for buttons and fields, `rounded-surface` for cards, `rounded-pill` for round things. Only things that float (menus, dialogs) have a shadow.

**Behaviour**

1. **One filled button per screen.** Everything else is `outline` or `ghost`.
2. **Nothing jumps.** Keep room for a field error (`min-h-5`), and show a result in the place where the action was.
3. **Never disable a button without a reason.** Let people press it, then move focus to the first thing that needs an answer.
4. **No hint text under buttons.**
5. **Say the cause and the next step.** Never "Something went wrong". Use sentence case, short words and no jargon.
6. **State is never colour alone.** It also has an icon or words.
7. **While something is sending,** lock the whole form, not just the button: `readOnly` on fields, `disabled` on ChoiceGroup and on every button.
8. **When what had focus goes away,** move focus to what replaced it, such as the new title or the retry button.
9. **Phones:** buttons get taller by themselves. A form button is full width below `sm` and at least 44px tall, which `size="lg"` already is. For the default size, add `max-sm:min-h-(--target-min)`. Everything works by keyboard, and each field has a label.

**The frame of a page.** The app already draws the top bar and the sidebar. A screen starts with this:

```tsx
<div className="mx-auto flex w-full max-w-content flex-col gap-8 p-page pb-24 md:p-page-md md:pb-24">
  <header className="flex flex-col gap-1">
    <h1 className="text-xl font-semibold tracking-tight">Page title</h1>
    <p className="text-muted-foreground">One sentence that says why.</p>
  </header>
  {/* the work */}
</div>
```

A page that sits below another one starts its header with `<BackLink href="/get-started" label="Get started" />` from `@/components/back-link`. Name the place, never just "Back".

**A task with one screen** is this frame, one Card with the questions, and the buttons below the Card. It needs no StepOverview or StepPanel. When it is finished, the same frame shows a new title, a StatusBanner `success` that says what happens next, and one filled button to go on.

`max-w-content` is 46rem, for reading and forms. `max-w-wide` is 72rem, for lists of cards.

---

## The seven core components

| Component | Use it to | Live |
|---|---|---|
| [StepList](#steplist) | Show a whole path and do the current step | [Storybook](https://respond-case-storybook.vercel.app/?path=/docs/components-steplist--docs) |
| [StepOverview](#stepoverview) | Show where someone is in a task with several screens | [Storybook](https://respond-case-storybook.vercel.app/?path=/docs/components-stepoverview--docs) |
| [StepPanel](#steppanel) | Hold the one step being worked on | [Storybook](https://respond-case-storybook.vercel.app/?path=/docs/components-steppanel--docs) |
| [ChoiceGroup](#choicegroup) | Ask a question with a few answers | [Storybook](https://respond-case-storybook.vercel.app/?path=/docs/components-choicegroup--docs) |
| [ChannelCard](#channelcard) | Offer a channel to connect | [Storybook](https://respond-case-storybook.vercel.app/?path=/docs/components-channelcard--docs) |
| [StatusBanner](#statusbanner) | Say what state something is in | [Storybook](https://respond-case-storybook.vercel.app/?path=/docs/components-statusbanner--docs) |
| [ErrorWithRetry](#errorwithretry) | Say why something failed and let people try again | [Storybook](https://respond-case-storybook.vercel.app/?path=/docs/components-errorwithretry--docs) |

StepList, StepOverview and StepPanel share one `Step` type, so a step is described once and can be shown in all three.

```ts
type Step = {
  id: string
  title: string
  status: "not-started" | "in-progress" | "done" | "blocked" | "skipped"
  description?: ReactNode
  actionLabel?: string      // the main button of the open step
  alternative?: ReactNode   // the quiet choice beside it
  external?: boolean        // happens in someone else's product
  externalWith?: string     // its name, e.g. "Meta"
  blockedReason?: string    // required when blocked: what is being waited for
  estimate?: string         // e.g. "2 min"
  result?: string           // shown once done, e.g. the connected number
  doneActionLabel?: string  // quiet button once done, e.g. "Manage"
  progress?: number         // 0 to 1, for a step that is itself a longer task
  content?: ReactNode       // a short form that takes the place of the buttons
  visual?: ReactNode        // a small decorative picture, hidden on phones
}
```

### StepList

`import { StepList, type Step } from "@/components/step-list"`

**What it is for.** A short path from top to bottom. Only the current step is open, with its explanation and the one filled button. Get started uses it.

**When not to use it.** For one action, use a Button. For a task with a screen per step, use StepOverview and StepPanel.

| Prop | Type | Notes |
|---|---|---|
| `steps` | `Step[]` | Three to five works best |
| `onAction` | `(id) => void` | The step's button |
| `onAlternative` | `(id) => void` | The quiet choice beside it |
| `onMarkComplete` | `(id) => void` | "I finished this in Meta", for external steps we cannot detect |
| `onSkip` | `(id) => void` | Adds "Skip for now" |

**States.** Not started (outlined number), in progress (filled number), partly done (ring), done (tick), blocked (hourglass), skipped (minus).

**Rules**
- Only real actions count as progress. There is no step that is done by reading.
- The first step in progress is the open one. Do not repeat its action elsewhere on the page.
- Skipped steps leave the total and can still be done later.
- `content` is for one or two fields, not a whole form.

```tsx
<StepList
  steps={[
    { id: "connect", title: "Connect WhatsApp", status: "done", result: "+60 12 345 6789" },
    { id: "message", title: "Receive your first message", status: "in-progress", description: "Write to your number from your own phone.", actionLabel: "Open Inbox" },
    { id: "invite", title: "Invite a teammate", status: "not-started", estimate: "1 min" },
  ]}
  onAction={(id) => router.push(paths[id])}
/>
```

### StepOverview

`import { StepOverview } from "@/components/step-overview"`

**What it is for.** The names and progress of all steps, in one bar at the top of a task. Channel setup and sign-up use it.

**When not to use it.** For a task with one screen. On a page that has a StepList, because steps are listed and ticked in one place only.

| Prop | Type | Notes |
|---|---|---|
| `steps` | `Step[]` | Only `id`, `title` and `status` are shown |
| `label` | `string` | Names the list for screen readers, e.g. "WhatsApp setup steps" |

**States.** Not started (empty), in progress (half full), done (full), blocked (half full in amber, with an hourglass), skipped (grey). In a narrow space the names become "Step 2 of 4".

**Rules**
- One colour for progress. How full it is says the state, so do not turn it green at the end.
- It changes when someone moves to another step, never while they answer.
- Keep titles to four words or fewer.

```tsx
<StepOverview label="WhatsApp setup steps" steps={steps} />
```

### StepPanel

`import { StepPanel } from "@/components/step-panel"` and `import { SetupPanel } from "@/components/setup-panel"`

**What it is for.** The one step being worked on: its title, why it matters, and its form. SetupPanel is the frame around it: a card that keeps the same size from step to step, with what helps beside it.

**When not to use it.** For a list of steps, use StepList. For settings or content that is not a step, use Card.

| Prop | Type | Notes |
|---|---|---|
| `step` | `Step` | Uses `title`, `description`, `status`, `external`, `externalWith`, `blockedReason` |
| `children` | `ReactNode` | The form and its button |
| SetupPanel `status` | `ReactNode` | Optional StatusLine along the bottom |
| SetupPanel `aside` | `ReactNode` | Optional column beside the card: Prerequisites, then HelpLinks. Below the card on small screens |

**States.** With a form, in another product (badge "In Meta"), waiting (shows `blockedReason`), text only.

**Rules**
- One at a time, always inside a SetupPanel, with a StepOverview above it.
- The main button sits at the bottom: give it `mt-auto`.
- Moving to the next step moves keyboard focus to its title. This is built in.

```tsx
import { Prerequisites } from "@/components/prerequisites"
import { BotTokenForm } from "@/components/step-forms"

<StepOverview label="Telegram setup steps" steps={steps} />
<SetupPanel aside={<Prerequisites items={[{ id: "account", label: "A Telegram account" }]} />}>
  <StepPanel step={current}>
    <BotTokenForm onSubmit={save} />
  </StepPanel>
</SetupPanel>
```

### ChoiceGroup

`import { ChoiceGroup } from "@/components/choice-group"`

**What it is for.** One question with two to nine answers people can tap. One answer, or several.

**When not to use it.** For more than nine answers, use NativeSelect. For on and off, use Switch. To filter a list, use ToggleGroup.

| Prop | Type | Notes |
|---|---|---|
| `legend` | `string` | The question. Required |
| `hideLegend` | `boolean` | Only when a heading right above asks the same question |
| `options` | `{ value, label, hint?, icon? }[]` | `hint` explains an answer in a few words |
| `value` | `string[]` | Always a list, also for one answer |
| `onValueChange` | `(value) => void` | |
| `multiple` | `boolean` | Lets people pick several |
| `max` | `number` | With `multiple`. Say the limit in the question |
| `columns` | `2 \| 3` | 3 for very short answers |
| `error` | `string` | What is missing. Shown under the answers, outlines them, and is read out. Pass `""` while nothing is wrong, so its line stays free |
| `invalid` | `boolean` | The outline alone, when the message is elsewhere |
| `disabled` | `boolean` | While the form is sending |
| `id` | `string` | To move focus: `document.getElementById(id)?.querySelector("input")?.focus()` |

**States.** Nothing picked, picked, several picked, limit reached, skipped, with an error, disabled, with hints.

**Rules**
- Do not pick an answer for people if it has consequences.
- Set `error` or `invalid` only after they tried to continue.

```tsx
const [answer, setAnswer] = useState<string[]>([])

<ChoiceGroup
  legend="Which number will you use?"
  options={[
    { value: "new", label: "A new number", hint: "Not on WhatsApp yet" },
    { value: "business", label: "My WhatsApp Business number", hint: "You keep using the app" },
  ]}
  value={answer}
  onValueChange={setAnswer}
/>
```

### ChannelCard

`import { ChannelCard } from "@/components/channel-card"`

**What it is for.** One channel in a list: logo, name, what it does, one button.

**When not to use it.** For anything that is not a channel, use Card. For a channel that is only mentioned, use ChannelIcon with its name.

| Prop | Type | Notes |
|---|---|---|
| `channel` | `Brand` | Picks the logo, e.g. `"whatsapp"` |
| `name`, `description` | `string` | One short sentence |
| `badge` | `string` | A reason to pick it, e.g. "Quickest" |
| `progress` | `{ done, total }` | While setup is under way |
| `connected`, `address` | `boolean`, `string` | The address replaces the description |
| `onSelect` | `() => void` | |

**States.** Available ("Connect"), with a badge, in progress ("Continue"), connected ("View").

**Rules**
- Every card in a list has the same shape. The button's words follow the state by themselves.
- A `badge` goes on one card only.

```tsx
<div className="grid gap-4 sm:grid-cols-2">
  <ChannelCard channel="whatsapp" name="WhatsApp" description="Reply from your business number." onSelect={openWhatsApp} />
  <ChannelCard channel="telegram" name="Telegram" description="Chat through a Telegram bot." badge="Quickest" onSelect={openTelegram} />
</div>
```

### StatusBanner

`import { StatusBanner } from "@/components/status-banner"`

**What it is for.** A message that stays, about the state of something: information, waiting, success or a problem.

**When not to use it.** For a field, use FieldError under that field. For a failure that can be tried again, use ErrorWithRetry. Inside a SetupPanel, use StatusLine.

| Prop | Type | Notes |
|---|---|---|
| `variant` | `"info" \| "pending" \| "success" \| "error"` | Each has its own icon |
| `title` | `string` | One short sentence |
| `children` | `ReactNode` | What happens next |
| `actionLabel`, `onAction` | `string`, `() => void` | One outlined button |
| `onDismiss` | `() => void` | Adds a close button |

**States.** Info, pending (spinner), success, error. With or without an action, text or a close button. Screen readers hear an error at once and the others when they are free.

**Rules**
- One per screen.
- It never replaces the filled button of the screen.

```tsx
<StatusBanner variant="pending" title="Meta is checking your business" actionLabel="Check again" onAction={check}>
  This can take a day. You can keep working.
</StatusBanner>
```

### ErrorWithRetry

`import { ErrorWithRetry } from "@/components/error-with-retry"`

**What it is for.** An action failed, and trying again may help.

**When not to use it.** For a wrong answer in a form, use FieldError. When trying again cannot help, use StatusBanner `error` and say what to do instead.

| Prop | Type | Notes |
|---|---|---|
| `title` | `string` | What failed, in one sentence |
| `cause` | `ReactNode` | Why. Required |
| `nextStep` | `ReactNode` | What to do if trying again does not help |
| `onRetry` | `() => void` | |
| `retrying` | `boolean` | Shows a spinner and switches off both buttons |
| `retryLabel` | `string` | "Try again" unless you change it |
| `secondaryLabel`, `onSecondary` | `string`, `() => void` | Another way out |

**States.** Failed, retrying, with a second way out, retrying with a second way out.

**Rules**
- Keep everything people typed.
- It goes where the buttons were. Move focus to its first button when it appears.
- Its buttons do not submit a form. If it sits inside one, handle Enter on the fields yourself.
- Its retry button is filled, so it takes the place of the screen's main button while it shows.

```tsx
<ErrorWithRetry
  title="Your number was not verified"
  cause="The code expired after 10 minutes."
  onRetry={sendNewCode}
  retrying={sending}
  retryLabel="Send a new code"
/>
```

---

## Atoms you will need on most screens

**Button.** `import { Button } from "@/components/ui/button"`. Variants: `default` (filled, one per screen), `outline`, `ghost`, `link`, `destructive`. Use `size="lg"` (32px) for the main button of a form and the default (28px) everywhere else. An icon inside gets `data-icon="inline-start"` or `"inline-end"` and no size. A button that is really a link: `<Button nativeButton={false} render={<Link href="/inbox" />}>Open Inbox</Button>`. While it works, disable it and put a `<Spinner data-icon="inline-start" />` before its words.

**A field.** Label, input and room for an error always come together:

```tsx
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field data-invalid={Boolean(error) || undefined} className="gap-1.5">
  <FieldLabel htmlFor="name">Business name</FieldLabel>
  <Input id="name" value={name} aria-invalid={Boolean(error) || undefined} onChange={(e) => setName(e.target.value)} />
  <div className="min-h-5">{error && <FieldError>{error}</FieldError>}</div>
</Field>
```

Give the error an `id` and point the input's `aria-describedby` at it. Mark what can be left out with "(optional)" in the label, and leave required fields unmarked. Several fields in a column sit `gap-2` apart, because each one already keeps room for its error.

**Card.** `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"`. It brings its own padding, so do not add `p-card`. That token is for a surface you build yourself.

```tsx
<Card>
  <CardContent className="flex flex-col gap-4">{/* fields */}</CardContent>
</Card>
```

Also there: Textarea, NativeSelect, Checkbox, Switch, Badge, Spinner, Avatar, Separator, Tooltip and Tabs, all in `components/ui/`.

---

## Supporting components

These belong to one part of the product, such as the Inbox or the AI Agent. Reuse them there. They are not in the Storybook sidebar, because other teams do not need them. Their props are commented in `components/`, and an example of every state is in `tests/components/`.

| Component | Purpose | Rule to remember |
|---|---|---|
| Prerequisites | What to have ready for the current step, beside it in a SetupPanel | Plain information, three items at most. Never add checkboxes |
| StatusLine | The one line where a SetupPanel reports its state | One short sentence, always the same height. Outside a panel use StatusBanner |
| VideoGuide | An optional video, opened over the page | Goes in HelpLinks, as `video`. Load the player only when asked |
| WorkspacePreview | The workspace filling in during sign-up | Changes when a step is finished, and keeps its size |
| OutsideStep | A step in someone else's product | List what happens there before the person leaves |
| BusinessDetailsForm, BotTokenForm, SendTestStep | The work inside a setup step | Say which part is wrong, not just that it is wrong |
| MetaConnectStep | The step that happens in Meta's window | List what is in there. If it closes early, mark where, and keep the same button |
| FirstMessageStep, QrCode | Scan, write, and watch the first message arrive | Phones get the link only. The code stays dark on white in both themes |
| WhatsAppCosts | Meta's prices and limits | One press away, never on top of the success message |
| MetaWindow | Stands in for Meta's window | Prototype only. Never copy Meta's login |
| NumberStep | The first WhatsApp question: which number do you have? | Advice only after an answer, and the main button does what the advice says |
| HelpLinks | Video, guide and support in one short list. Ava is the round button on every screen | One per page, in the column beside the task. Never in a menu |
| TryItDialog | Write to a test number before connecting anything | Say it is a test, and never count it as progress |
| BackLink | The quiet way back, above the title | Name the place, never just "Back". It goes where someone came from, or to the page above. Home, Inbox and Get started have none |
| StepPeek | A small picture of what one setup step gives you | Decorative, inside the open step only, hidden on phones |
| TemplatePicker | Ways to start an AI Agent, each shown by how it talks | Only one template says "Fits you". Starting from scratch is last and quieter |
| AgentEditor | An AI Agent as three questions: how it talks, what it does, what it knows | A template fills in all three. Never leave a blank for someone to find |
| PathCard, InviteForm | The next step, asked inside the conversation it is about. InviteForm takes one email and no role | One question at a time, always the same size, and never in the way of the reply box |
| ChatPeek | One question and its answer, small enough to sit inside another surface | Never crop it |
| ChatPanel | A private chat with something that answers by itself: your agent while you build it, or Ava | Say who is answering and who can see it |
| HelpLauncher | The floating button that opens Ava | On every screen, except those with their own message box. On phones, also hide it where it would cover the main button |
| ChannelPhone | What the customer sees, beside the first chat in the Inbox | A preview, never the only place for information |
| ConversationList, ConversationRow | Who wrote, from where, who answers and how long they have waited. Two lines a row | Samples are labelled once, above the first of them |
| ChatThread, MessageComposer | One conversation and the reply box. Messages sent in a row share one face and one time | AI replies are tinted and labelled "AI" |
| ContactPanel | Who this is, as plain properties, then a short summary | Facts only from the conversation |
| SignupForm | Three-field sign-up | Pressing the button too early goes to the first empty field and outlines it. No hint text under the button |
| AppSidebar | Get started, named groups of pages, channels, account | Every group has a name. Leave out `setup` when it is over: the item folds away |
| AppTopbar | Logo and search across the app | Nothing here that leads nowhere |
| AppSearch | Jumps to any page or channel | Also opens with ⌘K or Ctrl K |
| AccountMenu | Business, person, trial, theme, help | The trial is a quiet line, never a banner |
| ProgressRing | Progress in the space of an icon | Becomes a tick at 100. Label it unless the words beside it say the progress |
| PersonAvatar, AgentAvatar, HelperAvatar | Initials on five quiet colours for people, a dark mark for your AI Agent, a blue one for Ava | Never use Ava's mark for an agent a business created |
| ChannelIcon, Logo | Channel and product marks | Channel colours only on channel marks. `compact` is the mark alone |
| Artwork, HeroScene | The brand picture, painted in CSS | Decorative. Sign-up only. Use `scrim` behind white text |
| ProgressBar | Token-driven bar | Needs a label |
| DemoControls | Switches for slow or rare states | Prototype only. Sits at the end of the top bar with a dashed outline, so it does not read as the product |

The shadcn primitives in `components/ui/` are the base of everything. The ones most screens need are under Atoms in Storybook.

## Where the values live

`tokens/tokens.css` is the only file with design values: colour (light and dark), type, spacing, corners, shadows, motion and sizes. Change a value there and every component follows. Not tokens: the proportions of a page's columns, the painted artwork, and the four colours in Google's logo.
