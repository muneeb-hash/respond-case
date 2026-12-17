# respond.io onboarding: from sign-up to a working Inbox

**Prototype:** https://respond-case.vercel.app  
**Storybook:** https://respond-case-storybook.vercel.app

**Short on time?** Open [Connect WhatsApp](https://respond-case.vercel.app/channels/whatsapp). That is the issue I chose. The other screens show how it fits into the whole first run.

My answer to the respond.io Product Designer test. I reviewed the live trial, then redesigned the first run as one flow: a customer writes, an AI Agent answers, and a teammate takes over when a person is needed.

| Task | Where |
|---|---|
| 1. Review | [Task 1](#task-1-review) below, every finding in [`docs/findings.md`](docs/findings.md), screenshots in [`docs/evidence/`](docs/evidence/) |
| 2. Redesign | [Task 2](#task-2-redesign) below, `screens/`, `components/`, `stories/`, [`tokens/tokens.css`](tokens/tokens.css) |
| 3. Hand over | [Task 3](#task-3-hand-over) below, [`docs/components.md`](docs/components.md), [`docs/prompt.md`](docs/prompt.md), second screen: [Invite your team](https://respond-case.vercel.app/team) ([code](screens/second-screen/invite-team.tsx)) |

**What I assumed.** I tested alone, as a first-time user with no business, and never finished connecting a channel. I have no respond.io usage data. In the prototype, Meta's window, the incoming messages and the AI replies are simulated, and the people are invented. The full list is in [`docs/decisions.md`](docs/decisions.md#all-assumptions).

---

## Task 1: Review

I ranked the issues by one question: **how likely is this to stop someone from getting their first customer message during the 7-day trial?**

| Rank | Issue | Why it is here |
|---|---|---|
| 1 | Connecting WhatsApp does not prepare or protect you | Without a channel, no customer can write to you |
| 2 | The checklist shows progress, but not how the product works | It can look nearly done while nothing works yet |
| 3 | Sign-up is long and the first screen competes with itself | It slows people down, but does not stop them |

### 1. Connecting WhatsApp does not prepare or protect you

**Where.** Get started → Connect Channel → WhatsApp, up to Meta's window.

**What goes wrong**
- You are asked which number you have. I answered that I had none, read the advice and clicked "I will get a new number". ["Valid phone number" turned green](docs/evidence/07-no-number-green-tick.jpg), although I still had no number.
- If your number is on personal WhatsApp, you are told to delete that account. The main button still says ["Continue with this number"](docs/evidence/05-personal-number-result.png).
- Your legal name, address and website are first mentioned on screen 5 or 6, just before Meta asks for them.
- If you cancel at Meta, you get a red error with no cause and no retry. Coming back means clicking Next about four times.

**Who is affected.** Everyone who starts with WhatsApp. Most of all, owners whose business number is on their personal WhatsApp, and people with no spare number.

**Why it matters.** *For the user:* this number is how customers reach them, and a wrong click can cost them their chats. *For respond.io:* a trial with no channel never shows what the product does, so there is little reason to pay.

### 2. The checklist shows progress, but not how the product works

**Where.** The four-step checklist on Get started, and the Inbox.

**What goes wrong**
- My checklist said [2 of 4](docs/evidence/02-checklist-2-of-4-no-channel.jpg) with nothing connected. Reading about Lifecycle and clicking "Got it!" counts as a quarter.
- Publishing an AI Agent ticks its step, but the agent gets no chats until you also [make it the default](docs/evidence/14-active-agent-no-default.jpg). The checklist never says so.
- Channels, AI Agents, Lifecycle and teammates are four separate tasks. Nothing says how they work together.
- "Connect Channel" opens [a list of 26 cards](docs/evidence/03-channel-catalog.jpg) in a new tab. The checklist stays behind.

**Who is affected.** Every new account, and most of all people who have never used a shared inbox.

**Why it matters.** *For the user:* they believe they are nearly done, then open an [empty Inbox](docs/evidence/10-empty-inbox.jpg). *For respond.io:* checklist completion looks healthy while the account is not working, so the number hides the problem.

### 3. Sign-up is long and the first screen competes with itself

**Where.** From the sign-up form to the first view of the product.

**What goes wrong**
- Six screens and more than 15 inputs come before the product.
- The Next button is disabled and [nothing says what is missing](docs/evidence/signup-step-1-business.png).
- The first view shows [a pop-up, a checklist and an upgrade bar](docs/evidence/01-welcome-popup.png) at once.

**Who is affected.** Everyone who signs up.

**Why it matters.** *For the user:* it is work before any value. *For respond.io:* people who leave here are never seen again, although those who stay can still succeed.

### The issue I chose

**Connecting WhatsApp.** It is the only one of the three that fully blocks the first useful result, and it carries the most risk for the user. It has the most depth in the prototype.

I did not stop there. A connected channel with nobody answering is still not a working setup, so I carried the same fix through the steps before and after it. That covers issues 2 and 3 as well.

### How I would measure it

The funnel in PostHog, per new workspace:

| Step | Event | Tells me |
|---|---|---|
| 1 | Account created (the sign-up event respond.io already uses, or a new one) | Who starts |
| 2 | `channel_setup_started` | Who tries, and with which `channel` |
| 3 | `channel_setup_exited`, `channel_setup_resumed` | Where people leave (`lastStep`) and who comes back |
| 4 | `channel_connected` | Who finishes |
| 5 | `first_inbound_message_received` | Who gets the first useful result |

**The number I expect to change:** the share of new workspaces that connect a channel in their first session.

**What would tell me it worked:** half of new workspaces get the new flow for four weeks. It worked if that share is **at least 20% higher** than in the old flow (for example 24% instead of 20%) and the share with a customer message within 7 days goes up too. The 20% is my own bar for a change this size, not a forecast. I would set the final one once I know today's number and how many people sign up.

**What would tell me it did not:** more channels connected but no more first messages. Then I only moved the place where people get stuck. Support contacts during setup must not go up either.

Events 2 to 5 already fire in the prototype (`lib/analytics.ts`). Nothing is sent anywhere.

---

## Task 2: Redesign

**The idea: a setup you can finish on your own.** Each step leads to the next, and the help is inside the step instead of in an article.

1. **Sign up** in four short screens.
2. **Get started** shows four real steps: connect a channel, receive a message, create an AI Agent, invite a teammate. Only the current one is open.
3. **Connect WhatsApp.** Say which number you have and get advice for that answer only. Fill in what Meta will ask. Connect. Send the first message from your own phone.
4. **The Inbox** opens with that message and asks who should answer it.
5. **Create your AI Agent** from a template, try it in a private chat, publish it, and watch it answer the waiting customer.
6. **Invite a teammate** for the chats the agent cannot handle.

### Before and after

| | Before | After | Why |
|---|---|---|---|
| Your number | Two different situations share one answer. No number gets a green tick | Four clear answers, and the main button does what the advice says | The riskiest choice should not be the easiest click |
| What Meta needs | Mentioned on screen 5 or 6 | Filled in on step 2, before Meta opens | People can stop before they are stuck, not after |
| Leaving early | A red error, then Next four times | Says which Meta screen you left, and opens where you stopped | Finding a document should not cost you your place |
| Help | One page with a large video and six places to get help | One question, with what to have ready and one short help list beside it | The next action is the first thing you see |
| Progress | Reading counts as 25% | Only real actions count | The number should be true |
| AI Agent | Published, but gets no chats | Publishing puts it on new chats, and you see its first answer | Done should mean it works |
| Sign-up | Six screens, a silent disabled button | Four screens, and the button takes you to what is missing | Less work before any value |

### Decisions and trade-offs

- **The whole flow, not one screen.** The brief asks for one fix. I chose more because the steps not adding up was itself a finding. The cost: sign-up and the Inbox have less depth than WhatsApp.
- **Seven core components, not five.** Setup needs a way to show steps, ask questions, offer channels and report problems, and with five I would have left one of these out. Smaller pieces (atoms) and Inbox parts sit below them.
- **Meta keeps its window.** respond.io cannot change it, so I designed what comes before and after.
- **Two helpers, kept apart.** Ava helps you set up. Your AI Agent answers your customers. They have different names, colours and places.
- **A shared test number** lets people see a message arrive before they connect anything. It is my proposal, and engineering would have to confirm it.

More decisions, what needs engineering and the patterns I studied on Mobbin are in [`docs/decisions.md`](docs/decisions.md).

### With more time

1. Watch five first-time users do this, with and without a Meta business account.
2. Check the shared test number, and publishing as the default agent, with engineering.
3. Build the Meta step on the real window and see which screen people leave on most.
4. Test with a screen reader. So far only automated accessibility checks have run.

---

## Task 3: Hand over

**The instructions** are in [`docs/components.md`](docs/components.md): general rules, then purpose, when not to use it, props, states and an example for each of the seven core components.

**The second screen** is [Invite your team](https://respond-case.vercel.app/team) ([code](screens/second-screen/invite-team.tsx)). A fresh AI session built it from those instructions alone, in one prompt. It invented nothing, and it exposed three faults in my components and several gaps in my instructions. The prompt and every correction are in [`docs/prompt.md`](docs/prompt.md).

### How another team would use this

**Start.** Copy `tokens/`, `app/globals.css`, `components/`, the `lib/`, `hooks/` and `public/` files they use, and `docs/components.md` into your project. Point your AI tool at `docs/components.md` in its project instructions. Build one small screen first. When a second team joins, I would turn the folder into a versioned package, not before.

**Get updates.** Each release has a short note: what changed, and whether you need to do anything. A change to a value in `tokens.css` reaches every component without work. If a prop is renamed or removed, the old one keeps working for one release. Every change is checked in Storybook first, in light and dark.

**Ask for a change.** Open an issue with the screen, what you could not do, and a screenshot. One person from design and one from engineering answer it every week. A missing option is added to the component. A new component needs two teams that would use it. Until then, use the closest one and do not build a private copy.

The `error` option on ChoiceGroup came about this way: the AI session hit the limit, reported it, and the component was fixed for everyone.

---

## Run it

```bash
npm install
npm run dev          # prototype on :3000
npm run storybook    # Storybook on :6006
npx vitest run --project storybook    # every component and screen, with accessibility checks
```

Next.js 16, React 19, Tailwind v4, shadcn on Base UI, Storybook 11. Storybook shows the seven core components, with a full page each, and the atoms. Parts that belong to one screen, and the screens themselves, are tested in `tests/` and kept out of the sidebar.
