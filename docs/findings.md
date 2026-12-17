# All findings

The [README](../README.md) has the three issues in short. This is everything I noted on my walkthrough in December 2026, with the evidence. Screenshots are in [`evidence/`](evidence/). The cancel error at Meta and the return to setup come from my first walkthrough and have no screenshot.

## 1. Blocker: connecting WhatsApp does not prepare or protect you

For many businesses, their WhatsApp number is how customers reach them. Connecting it should feel safe.

- **The check does not check.** I answered "I don't have a number to connect", read one screen of advice and clicked "I will get a new number". "Valid phone number" turned green, although I still had no number. [Screenshot](evidence/07-no-number-green-tick.jpg)
- **The riskiest answer has the wrong main button.** With a number on personal WhatsApp, you are told to delete that account and back up your chats. The main button then says "Continue with this number". [Screenshot](evidence/05-personal-number-result.png)
- **Two different situations share one answer.** Personal WhatsApp and the WhatsApp Business App are [a single option](evidence/04-number-question.png), but only the Business App can stay in use after you connect. That safer route is a text link.
- **The free number comes without its warning.** People with no number are offered [a free one from Meta](evidence/06-no-number-advice.jpg). respond.io's [help page](https://respond.io/help/whatsapp/whatsapp-business-api-quick-start) says it is for testing only. The screen does not.
- **The first WhatsApp page has no clear starting point.** [The video is the largest thing on it](evidence/13-whatsapp-first-page.jpg) and pushes the heading and "Get started" to the lower part of the screen. The channel name and description appear in both the sidebar and the main area. There are three ways to start and six places to get help: a support link, the Help Center, two articles, the video and Copilot. Nothing tells you what to read first.
- **What you need comes late.** It takes 6 to 7 screens to get from the checklist to Meta. The legal company name, official address and website are first mentioned on screen 5 or 6.
- **Not being ready changes nothing.** "I will create one later" leads to the same [Connect With Facebook](evidence/08-connect-with-facebook.png) page as "Yes, I have access". It ends with "You're all set up and ready to go!" before anything is set up.
- **Stopping is costly.** Cancelling at Meta shows a red error with no cause and no retry. Coming back means clicking Next about four times, because setup does not reopen where you left it.

## 2. Friction: the checklist shows progress, but not how the product works

- **The steps never add up to one story.** The checklist introduces channels, Lifecycle, AI Agents and teammates one by one, but never shows how they work together: a customer writes, the AI Agent replies and sorts them, and a teammate takes over. I finished steps without knowing what they were for.
- **The AI Agent step is ticked before the agent has any work.** After publishing, I did not know what to do next. respond.io's [help page](https://respond.io/help/ai-agents/getting-started-with-ai-agents) explains that an agent replies only once conversations are assigned to it: by hand, by a Workflow, or by making it the default. My agent was active, but [no default was selected](evidence/14-active-agent-no-default.jpg), and the checklist never mentioned it.
- **A template can go live with a blank in it.** Its instructions still said "<your company name>", and Publish was already clickable.
- **Reading counts as a quarter of setup.** The Lifecycle step only explains a feature. Clicking "Got it!" ticks it and adds 25%, although nothing has been set up. It should either ask for a real action or leave the checklist.
- **Progress without a channel.** My checklist said [2 of 4](evidence/02-checklist-2-of-4-no-channel.jpg) with nothing connected, because publishing an AI Agent ticks another step. Inviting a teammate would make it 3 of 4, still with no way for a customer to write.
- **The step that matters most counts the same as the rest.** Connecting a channel comes first and is open by default, which is good. But it is still one of four equal steps, although customers cannot write to you without it.
- **The guide stops when the work starts.** "Connect Channel" opens Settings in a new browser tab, with [a catalog](evidence/03-channel-catalog.jpg) of 26 cards. Three channels appear more than once. The checklist stays behind in the old tab.
- **The Inbox cannot show what it does.** Until a channel is connected it is empty, and [a pop-up covers it](evidence/10-empty-inbox.jpg).
- **The best preview is hidden.** The AI Agent [test chat](evidence/11-agent-test-chat.png) works with no channel. It sorted my question as a Hot Lead, wrote a note for the team and assigned it. But the checklist only says "Set up AI Agents", so you would not know it is there.
- **Done and not done look alike.** Open steps use a grey tick, not an empty circle.

## 3. Friction: sign-up is long and the first screen competes with itself

- **Six screens and more than 15 inputs** come before the product.
- **The disabled button gives no reason.** [Nothing says what is missing](evidence/signup-step-1-business.png), and some labels are jargon, such as "Organization".
- **Three things ask for attention at once:** [a welcome pop-up](evidence/01-welcome-popup.png), a 0 of 4 checklist behind it, and a trial bar that says "Upgrade now".

## What works well

- The [WhatsApp Business App page](evidence/09-business-app-page.jpg) lists its limits before you connect. The main WhatsApp path should do the same.
- The AI test chat proves the product works before you commit to anything.
- Most channel pages I opened have a short video, and TikTok's region limits are shown up front.
- After an unfinished Telegram setup, a message offers a video and help from a person.
- Sign-up has step counters and Back buttons, and AI Agents start from templates instead of a blank page.

## Smaller design-system findings

- **Overlap:** the floating Copilot button [covers Send](evidence/12-copilot-covers-send.jpg) in the test chat. My first click opened Copilot instead of sending.
- **Colour:** the main button changes between blue, purple and orange.
- **Status:** success and error messages share the same "!" icon.
- **Naming:** "Create one from scratch" and "Start from scratch" mean the same thing.
- **Consistency:** card sizes and buttons differ between the catalog, templates and agents list.
- **Labels:** some toolbar icons have no label.
