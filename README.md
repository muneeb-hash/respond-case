# Respond Case: guided first run and channel setup

**Prototype:** _add Vercel URL after deploy_
**Storybook:** _add Vercel URL after deploy_

A product design assessment for respond.io. It covers a first-run review, a connected redesign of the three biggest problems, and a small component system with Storybook.

## Assumptions

- I tested as a first-time user with no business. No channel was connected, so I never saw the Inbox empty state or live channel data. I know respond.io's "WhatsApp connected" screen only from a video they posted.
- I have no Telegram timing data, so none is claimed.
- Benchmarks are patterns I saw in help centres and on Mobbin. They are not proof of a conversion lift.
- The prototype does not open Meta. A dialog stands in for Meta's window, says so, and lets you choose how it ends. The number, link and QR code are samples.
- WhatsApp prices and limits come from [Meta's pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) and respond.io's [help page](https://respond.io/help/whatsapp/whatsapp-cloud-api), read in December 2026. The 1,000 free replies a month started on 1 October 2026.
- The prototype uses simulated events. The "Prototype" button in the top bar triggers things that happen outside the product, such as the first customer message.
- The redesign is based on my own walkthrough and respond.io's public site. It is a concept, not an official design. The logo is respond.io's own, from its website.
- Conversations, people and AI replies are invented. Sample chats are labelled "Sample". The AI replies are scripted: they read the agent settings on screen, but no model is called.
- "Continue with Google" signs in a demo account. No real sign-in happens.
- **The three steps after sign-up** follow [my screenshots of the live trial](docs/evidence/): business, customers, profile, with the same nine questions in the same order. The closed dropdowns hid their options, so the choices for industry, customer type, role and "How did you hear about us?" are assumed, apart from "Other businesses (B2B)" and "Owner".
- The email code that respond.io sends during sign-up is left out of the prototype.
- The channel list is the 14 channels on respond.io's [help page](https://respond.io/help/channels), read in December 2026. WhatsApp and Telegram setup are built in full. The other 12 open a page that says they are not.
- Setup times on screen ("about 5 min") are placeholders, not measurements.
- **The setup videos are respond.io's own**, from its help pages for [WhatsApp](https://respond.io/help/whatsapp/whatsapp-cloud-api) and [Telegram](https://respond.io/help/telegram/telegram). They date from 2023, so some screens may differ from today's product. The dialog says so.
- Analytics are a stub with the final event names. Nothing is sent anywhere.

## What is in this repo

| Path | What |
|---|---|
| `tokens/tokens.css` | Colours, type, radius, shadows, motion and progress, in light and dark |
| `components/` | The core components, plus the inbox, agent and picture components |
| `stories/atoms/` | The smallest pieces, such as button, badge and input, with every state |
| `stories/molecules/` | Components made from atoms, such as the channel card, with every state |
| `tests/screens/` | Whole screens, tested but kept out of Storybook |
| `screens/welcome/` | The three steps after sign-up |
| `screens/get-started.tsx` | The setup guide, until it is finished |
| `screens/home.tsx` | Home, for every day after that |
| `screens/improved-step/` | Channel list and channel setup, the deep fix |
| `screens/second-screen/` | Task 3: the Inbox before the first message |
| `docs/components.md` | Purpose, when not to use, props and states, rules |
| `docs/prompt.md` | Task 3 prompt and the corrections I made |
| `docs/evidence/` | Screenshots from the findings (to add) |

Run it:

```bash
npm install
npm run dev          # prototype on :3000
npm run storybook    # Storybook on :6006
npm run build-storybook
npx vitest run --project storybook                        # every component and screen, light
STORYBOOK_THEME=dark npx vitest run --project storybook   # the same, dark
```

---

## Task 1: Findings

The three issues, ranked.

### 1. Blocker: channel connection does not prepare or support the user

This is the lead issue. Without a connected channel nothing else in the product can start, so every other improvement is wasted on someone who stalls here.

- **Late prerequisites.** It takes 6 to 7 screens from the checklist to the Meta handoff. The things you need (company name, legal name, address, a valid website, messaging policy) appear only on screen 5 or 6.
- **Jargon and repetition.** There are three WhatsApp paths: Business Platform (API), partner, BSP. The same question is asked twice. "Skip eligibility check" and "I will create one later" are ambiguous.
- **Contradicting button.** A personal-account result says to delete the account and back up chats, but the primary button reads "Continue with this number".
- **Consent and cancel.** The Meta consent bundles agreements and shows no step count. Cancelling shows a red error toast at bottom left, with no cause and no retry.
- **No resume.** Returning users click Next about 4 times. Answers are remembered, but there is no resume at the last step, and the checklist stays at 0 of 4. Back is the only exit.
- **Telegram** is simpler, but its "BotFather" link opens a respond.io blog article, not Telegram. Its step list starts low in the viewport, which is a visual hierarchy problem.

### 2. Friction: the checklist rewards passive steps

"Got it!" on Lifecycle moves the checklist from 0 to 1 of 4. Publishing an AI Agent with no channel ticks that step. 3 of 4 is reachable with no channel, contacts or conversations. All four items share one icon.

### 3. Friction: long sign-up and competing prompts

Six screens and more than 15 inputs. A disabled button does not say what is missing. Some labels are jargon ("Organization"). The first screen stacks a welcome modal, a 0-of-4 checklist and a trial banner.

### What works well

Templates instead of a blank page. The simpler Telegram path. Automatic instruction review before publish. Plain wording in the knowledge-source modal. Sign-up step counters and Back buttons.

### Design-system observations

- Card sizes and CTAs are inconsistent across the catalog, templates and agents list.
- The primary colour shifts between blue, purple and orange.
- Naming drifts: "Create one from scratch" and "Start from scratch".
- Success and error toasts share one "!" glyph.
- The floating chat bubble overlaps the Test chat send button.
- Toolbar icons have no labels.

Evidence screenshots will be in `docs/evidence/`.

---

## Task 2: The improved flow

### Scope and the trade-off

I fixed all three issues in one connected flow with one component set. Issue 1 is the deepest and gets the most polish. Issues 2 and 3 use the same components in the same flow.

The trade-off: covering three issues means each gets less depth than one issue alone would. If time were short, the cut line is: issue 1 in full, then issue 2, then issue 3 as a lighter screen. All three shipped, but issue 3 (sign-up) is the lightest.

### Before and after

| | Before | After |
|---|---|---|
| Sign-up | 6 screens, 15+ inputs, silent disabled button | 4 screens: account, then the same three steps with 6 required answers instead of 7, optional ones marked and "Organization" gone. Pressing Continue too early goes to the unanswered question and outlines it |
| First screen | Welcome modal + 0-of-4 checklist + trial banner | A Get started page with one banner: connect WhatsApp first. Below it, four steps in two groups. The trial sits quietly in the account menu |
| After setup | Not seen: I never finished the live checklist | Get started fills up in the sidebar, leaves on its own, and Home takes over |
| Checklist | Ticks on "Got it", publish with no channel | Progress comes from real events. Partial channel progress shows as partial. Test chat is a real step |
| Choosing a channel | Inconsistent cards and buttons across the catalog | One card for all 14: logo, name, what it does and one button. Plain groups, search on top |
| Channel setup | Eligibility questions first, then everything happens in Meta's window. Prerequisites last, no resume | Three steps: check your details, connect with Meta, send your first message. Details from sign-up are reused. Resume. One panel that keeps its size and place from the first step to the last. A short video for people who prefer to watch |
| Closing Meta's window early | A red error toast | Setup says which screen you left on, and offers the same button again |
| Connected (seen in respond.io's video) | A QR code beside long notes about pricing | A QR code and link to send your first message. Costs and limits are one press away |
| Errors | Red toast, no cause, no retry | The cause sits under the field or on the step it belongs to |

### Decisions

1. **Every step in view, one solid bar each.** All steps are named at the top from the first second, so the length of setup is never a surprise. The current step is fully blue and turns green when it is done. The bar moves only when you move to another step, never while you answer. Steps appear only there.
2. **Progress follows real actions, not reading.** Meta tells respond.io when someone finishes, or [which screen they closed the window on](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/implementation), so that step needs no manual tick. Telegram cannot report back, so it keeps an "I finished this in Telegram" button.
3. **Meta keeps its part.** Login, the number, its code and consent stay in [Meta's window](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/overview), because Meta owns the accounts and only Meta can ask for that login safely. I redesigned the parts respond.io controls: preparing people, keeping their place, and getting them to a first message. Step one shows the name and website from sign-up, which respond.io can [pass to Meta already filled in](https://developers.facebook.com/docs/whatsapp/embedded-signup/pre-filled-data).
4. **Verification is not a wall.** respond.io's help page says business verification is not needed to start sending, only to raise limits. So it is not a setup step. It sits under "Costs and limits".
5. **Resume.** Progress is saved. Get started says where you stopped, and setup opens on that step.
6. **Leaving early is not an error.** Closing Meta's window marks the screen you left on and keeps the same button. The AI Agent is offered meanwhile, because it works without a channel.
7. **One component set.** StepOverview runs both sign-up and channel setup. StepList runs the Get started guide, from the same step data. Each status has its own icon, so success and error are never the same glyph.
8. **Show the result, not only the steps.** A phone beside setup shows what the customer will see, and it updates with the real business name and number.
9. **The Inbox is never empty.** Before a channel is connected it holds labelled sample chats. After, it waits for your own first message.
10. **Answers change something.** Industry and reasons for chatting set the example questions for the AI Agent and the line in the Get started banner. The preview beside the form fills in when a step is finished, not on every click. "How did you hear about us?" helps respond.io, not the person signing up, so it is now optional. Company size, customer type and role stay required because the live trial requires them. I would ask the sales team whether they are needed on day one.
11. **The AI Agent floats.** It opens from a button at bottom right on Get started, Home and Channels. It is hidden on Inbox and AI Agent, where it would cover the send button, the same overlap I found in the current product.
12. **The channel list is data.** Adding a channel is one entry in `lib/channel-catalog.ts`. Search and filters follow.
13. **Accessibility.** State is shown by icon and text as well as colour. Every component and screen runs automated accessibility checks in both themes. Automated checks do not replace testing with assistive technology, which I have not done.
14. **Nothing moves.** Success, waiting and errors used to push the form down by up to 248px. Now the panel reserves its height, the main button stays on the bottom edge, and a status line changes its words and colour in place. WhatsApp's first two steps have no line, because they already show where things stand. A test walks through the whole WhatsApp setup at four widths and fails if the panel moves or changes size. Another picks and unpicks every sign-up answer and fails if the bar, the button or the picture moves.
15. **Video is optional and out of the way.** It is a small button beside the title and opens over the page, so setup keeps its place. The player loads only after the button is pressed.

16. **Get started is a place, and it ends.** It is the first item in the sidebar, with a ring that fills as real steps finish. At four of four the ring becomes a tick, the item folds away, and anyone on that page lands on Home. Someone reading their first message in the Inbox is left there. Home is for every day after that: who wrote, which channels are live, who answers.
17. **One filled button on the guide.** The banner asks for WhatsApp first. Every step below can still be done in any order, with quieter buttons.
18. **A frame that stays out of the way.** The top bar holds the logo, search and help. Search works: it jumps to any page or channel, also with ⌘K. The account menu at the foot of the sidebar holds the business name, the trial, the theme and help. Nothing in the frame leads nowhere.

### Patterns I looked at (Mobbin)

Most of these informed a pattern. One is followed closely: the frame and the Get started page take their layout from Klaviyo.

- Sidebar with a progress ring on Get started, top bar with search, and setup steps in two-column groups: [Klaviyo](https://mobbin.com/screens/fcdd0b95-4769-4e46-9293-0090b8122e3d)

- Numbered integration setup with a copy and open action per step: [Gumloop](https://mobbin.com/screens/10c24383-85bd-4e45-a71e-67b1995570b9)
- Locked steps in a numbered list: [Zapier](https://mobbin.com/screens/1c70d564-d2dd-4584-a53c-9a6a6c707ac7)
- Remaining-count and percent progress: [Remote](https://mobbin.com/screens/42074683-8843-4220-8a92-d33c9c73ed4b)
- Grouped checklist with n/m counts: [Squarespace](https://mobbin.com/screens/56e91ea0-90b5-483d-b7d3-f1a8ad276f3f)
- A short AI-setup checklist with one active step: [ManyChat](https://mobbin.com/screens/1d26ec3a-1315-45e9-b02d-75e76f8a4454)
- Empty inbox that points at setup: [Front onboarding](https://mobbin.com/flows/f5548745-4dab-47fb-a754-218a4cb20cfd)
- One field per screen sign-up: [Intercom onboarding](https://mobbin.com/flows/fb4adab8-44ac-4018-b14e-09362066a33e)
- Three-pane inbox with the customer's details: [Intercom](https://mobbin.com/screens/d4d6efaf-d387-4211-9bdf-1c207d1f2714), [Quo](https://mobbin.com/screens/166765a7-212b-45f5-b755-7d79ae4ab9c9), [Gorgias](https://mobbin.com/screens/cb663cdc-adc7-4b38-846e-0cdeae844df6)
- Agent settings beside a live test chat: [Chatbase](https://mobbin.com/screens/0f247934-8493-4cfd-bf62-c8456895ac60), [Langdock](https://mobbin.com/screens/065752db-06ad-4118-ad1c-8f95daa3f8a8)
- Channel cards in plain groups with search on top, the closest model for the Channels page: [Front](https://mobbin.com/screens/7a9b8f84-d2ed-4add-b906-9da32e3197e6)
- Video beside setup: [Hotjar](https://mobbin.com/screens/db028c8d-778c-4b5a-953f-66e61b20a81f), [Twingate](https://mobbin.com/screens/0764a44a-ad61-44a1-b75a-08b220f75d26). Video in a dialog: [Clay](https://mobbin.com/screens/15d5a05e-64f3-4c26-b9d6-1712818b7ed6)
- Calm waiting states: [Klaviyo](https://mobbin.com/screens/0e628465-e3f8-4149-96b5-bef342c93a8e), [Vercel](https://mobbin.com/screens/e5abe1c2-b7a1-4569-b8c3-b3d2f80f3914)
- One question per step after sign-up: [Navattic](https://mobbin.com/screens/72a3de1c-b922-47af-b4ab-8983a088c485), [HubSpot](https://mobbin.com/screens/d46ea2f3-cef9-45f8-9804-bfff9a660568)
- Phone preview beside the settings: [Klaviyo](https://mobbin.com/screens/85d04544-8f3c-450e-b6ab-573d34178df5), [Linktree](https://mobbin.com/screens/51cef67c-8549-46c6-a449-066e931b4216)
- Form on one side, picture on the other: [Lovable](https://mobbin.com/screens/839962fa-c7e4-459b-ab79-854280dcd121)
- Setup guide with the active step expanded: [Outseta](https://mobbin.com/flows/bd71adf0-7324-4769-b552-42b2cd5125e0)

### Measurement plan (PostHog)

Events: `channel_setup_started`, `channel_setup_exited`, `channel_setup_resumed`, `channel_connected`, `first_inbound_message_received`. They are defined in `lib/analytics.ts` and already fire in the prototype (logged to the console and session storage).

Funnel: `channel_setup_started` to `channel_connected`.

I expect fewer exits that never return, and more channels connected in the first session and the first day. I would not use checklist completion as the success metric, because that is what the old checklist rewarded.

### Next steps

- Test with 5 first-time users, with and without a Meta business account.
- Build the Meta step on the real window, and measure which screen people leave on most.
- Replace the stub analytics with PostHog and build the funnel.
- Add the personal-account result and the consent step to the flow, with the contradicting button fixed.
- Audit the existing product against the tokens (primary colour, toast glyphs, card sizes).

---

## Task 3: Adoption

The second screen, the Inbox before the first message, was built with an AI tool. The prompt and the corrections are in [`docs/prompt.md`](docs/prompt.md). The first version used only the existing components. It worked but looked like a wireframe, so the redesign added four inbox components: ConversationList, ChatThread, MessageComposer and ContactPanel.

**Adoption.** Teams use components from `components/`, read docs in `docs/components.md`, and see every state in Storybook, sorted into atoms and molecules. A new screen starts by listing which existing components it needs. A new component is only added when none fits, and it must arrive with stories for every state.

**Updates.** Colour, type, radius, shadow and motion values change in `tokens/tokens.css`, and every component follows. One example: white text on the dark theme's blue failed contrast in 60 stories, and one token fixed it. Component changes go through Storybook first, where all states and dark mode are visible, then ship.

**Change requests.** Anyone can open an issue with the screen, what the component could not do, and a screenshot. Small asks (a new variant or prop) are handled in the component. A request for a new component needs two real uses before it is added.

---

## Stack

Next.js 16, React 19, Tailwind v4, shadcn `base-nova` on `@base-ui/react`, Storybook 11 (`@storybook/nextjs-vite`), lucide.
