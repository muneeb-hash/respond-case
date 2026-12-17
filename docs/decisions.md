# Decisions, patterns and assumptions

The longer notes behind Task 2 in the [README](../README.md).

## Decisions

1. **Help belongs in the step.** If someone needs an article to finish a step, the step is missing something. The guide, support and video are still there, kept small.
2. **Ask first, then advise.** You see only the advice for your own answer, never all four cases at once.
3. **Only real actions count.** Creating an account, reading, asking for help and test messages never move the count. Skipped steps leave the total.
4. **The first message is the middle, not the end.** My earlier version finished there. A message nobody answers is not a working setup yet, so the guide goes on until an agent answers and someone can take over. Lifecycle no longer has its own step: your agent can mark new and hot leads for you.
5. **One thing to press on Get started.** My earlier version had a banner, a row of channels and two lists, and three of them led to the same place. I looked at about twenty guides on Mobbin. The calm ones show one list and keep the only main button inside the open step, so I rebuilt the page that way. The next version had a large picture on the right that took half the screen. It is now a small one inside the open step.
6. **Let people see the result before doing the work.** Connecting WhatsApp can wait on paperwork. The test number gives people something real to look at meanwhile.
7. **Meta keeps its part.** Login, the number, its code and consent stay in [Meta's window](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/overview). I redesigned what respond.io controls: preparing people, keeping their place and getting them to a first message. Business details can be [passed to Meta already filled in](https://developers.facebook.com/docs/whatsapp/embedded-signup/pre-filled-data), and Meta reports [which screen someone closed](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/implementation).
8. **Nothing jumps.** Messages change in place and the main button stays put. A test walks through WhatsApp setup at four widths and fails if the panel moves or changes size.
9. **Two helpers, kept apart.** Ava is respond.io's own helper, in the place Copilot has today, and answers your questions about setup. Your AI Agent answers your customers. They have different names, colours and places, so nobody mixes them up.
10. **The guide ends when you say so.** "Go to Home" closes it. Anything you skipped is waiting on Home.
11. **Everything on a setup screen helps you finish it.** My earlier version showed a phone with a sample message beside every step. It looked nice and did nothing, so I took it out. That space now says what to have ready and where to get help, and the whole page fits one laptop screen.
12. **Accessibility.** State is shown by icon and text as well as colour, and automated checks run on every component and screen in both themes. I have not tested with assistive technology.

## What needs engineering

- **The shared test number is a proposal.** respond.io does not offer it today, as far as I could see. The ready-written message would carry a code that links the sender to their workspace.
- **Publishing would also set the default AI Agent**, a setting that already exists. Today these are two separate jobs.
- **Tone and opening hours** are fields here. In respond.io today they are part of the written instructions.

## Patterns I looked at (Mobbin)

The frame, the top bar and sidebar, closely follows [Klaviyo](https://mobbin.com/screens/fcdd0b95-4769-4e46-9293-0090b8122e3d). The rest informed one pattern each:

- Get started as one list, with a small picture in the open step: [Outseta](https://mobbin.com/screens/48846715-4b2f-4727-918d-9018ce505f7d), [Dropbox Dash](https://mobbin.com/flows/383ee89d-c718-4feb-ae69-d25cbae2774c)
- The choice and its alternatives inside the step: [Wix](https://mobbin.com/screens/286aa89c-1dc6-4c5b-ab42-b69b1175d4c7)
- A sample conversation as the picture: [Gorgias](https://mobbin.com/screens/ec609aac-402a-4b48-ad48-e63dfce50b8a)
- Integration setup with one action per step: [Gumloop](https://mobbin.com/screens/10c24383-85bd-4e45-a71e-67b1995570b9)
- Empty inbox that points at setup: [Front](https://mobbin.com/flows/f5548745-4dab-47fb-a754-218a4cb20cfd)
- Channel cards in plain groups with search: [Front](https://mobbin.com/screens/7a9b8f84-d2ed-4add-b906-9da32e3197e6)
- One question per step after sign-up: [Navattic](https://mobbin.com/screens/72a3de1c-b922-47af-b4ab-8983a088c485), [HubSpot](https://mobbin.com/screens/d46ea2f3-cef9-45f8-9804-bfff9a660568)
- Three-pane inbox with customer details: [Intercom](https://mobbin.com/screens/d4d6efaf-d387-4211-9bdf-1c207d1f2714), [Gorgias](https://mobbin.com/screens/cb663cdc-adc7-4b38-846e-0cdeae844df6)
- Video in a dialog: [Clay](https://mobbin.com/screens/15d5a05e-64f3-4c26-b9d6-1712818b7ed6)

## All assumptions

- I tested as a first-time user with no business. No channel was connected, so I never saw live channel data. I know respond.io's "WhatsApp connected" screen only from a video they posted.
- I have no Telegram timing data, so none is claimed.
- Benchmarks are patterns I saw in help centres and on Mobbin. They are not proof of a conversion lift.
- The prototype does not open Meta. A dialog stands in for Meta's window, says so, and lets you choose how it ends. The number, link and QR code are samples.
- WhatsApp prices and limits come from [Meta's pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) and respond.io's [help page](https://respond.io/help/whatsapp/whatsapp-cloud-api), read in December 2026. The 1,000 free replies a month started on 1 October 2026.
- The prototype uses simulated events. The dark "Prototype" tab on the top edge of the window is not part of the product. It triggers things that happen outside the product, such as the first customer message.
- The redesign is based on my own walkthrough and respond.io's public site. It is a concept, not an official design. The logo is respond.io's own, from its website.
- Conversations, people and AI replies are invented. Sample chats sit under one "Sample conversations" label. The AI replies are scripted: they read the agent settings on screen, but no model is called. Links and files you add to an agent are listed, not read.
- "Continue with Google" signs in a demo account. No real sign-in happens.
- **The three steps after sign-up** follow [my screenshots of the live trial](evidence/): business, customers, profile, with the same nine questions in the same order. The closed dropdowns hid their options, so the choices for industry, customer type, role and "How did you hear about us?" are assumed, apart from "Other businesses (B2B)" and "Owner".
- The email code that respond.io sends during sign-up is left out of the prototype.
- The channel list is the 14 channels on respond.io's [help page](https://respond.io/help/channels), read in December 2026. WhatsApp and Telegram setup are built in full. The other 12 open a page that says they are not.
- The shared test number behind "Try it with our test number" is my proposal, not a feature I saw in respond.io. The prototype simulates it. Inviting a teammate sends no email.
- Setup times on screen ("about 5 min") are placeholders, not measurements.
- **The setup videos are respond.io's own**, from its help pages for [WhatsApp](https://respond.io/help/whatsapp/whatsapp-cloud-api) and [Telegram](https://respond.io/help/telegram/telegram). They date from 2023, so some screens may differ from today's product. The dialog says so.
- Analytics are a stub with the final event names. Nothing is sent anywhere.
