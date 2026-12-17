import { expect } from "storybook/test"

import { emptyProfile } from "@/lib/onboarding"
import { SetupProvider } from "@/lib/setup-store"
import { WelcomeScreen } from "@/screens/welcome/welcome"
import preview from "../../.storybook/preview"
import { demoProfile, screenParams, seed } from "./seed"

const blank = { account: { name: "Maya Chen", email: "maya@tideandclay.co", company: "" }, profile: emptyProfile, welcomeStep: 0, onboarded: false }
const named = { ...blank, account: { ...blank.account, company: "Tide & Clay" } }
const business = { ...emptyProfile, industry: "retail" as const, size: "1-10" }

const meta = preview.meta({ component: WelcomeScreen, parameters: screenParams("/welcome"), decorators: [(Story) => <SetupProvider><Story /></SetupProvider>] })

export const YourBusiness = meta.story({ beforeEach: () => seed(blank) })
export const YourBusinessFilled = meta.story({ beforeEach: () => seed({ ...named, profile: { ...business, website: "www.tideandclay.co" } }) })
export const AnotherIndustry = meta.story({
  beforeEach: () => seed({ ...named, profile: { ...emptyProfile, size: "1-10" } }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(await canvas.findByLabelText("Industry"), "Something else")
    await expect(canvas.getByRole("button", { name: "Continue" })).toHaveAttribute("aria-disabled", "true")
    await userEvent.type(canvas.getByLabelText("What is your industry?"), "Boat repair")
    await expect(canvas.getByRole("button", { name: "Continue" })).toHaveAttribute("aria-disabled", "false")
    // Picking a listed industry closes the field again.
    await userEvent.selectOptions(canvas.getByLabelText("Industry"), "Education")
    await expect(canvas.queryByLabelText("What is your industry?")).not.toBeInTheDocument()
    await userEvent.selectOptions(canvas.getByLabelText("Industry"), "Something else")
    await expect(canvas.getByLabelText("What is your industry?")).toHaveValue("Boat repair")
  },
})
export const YourCustomers = meta.story({ beforeEach: () => seed({ ...named, welcomeStep: 1, profile: business }) })
export const AnotherReason = meta.story({
  beforeEach: () => seed({ ...named, welcomeStep: 1, profile: { ...business, customers: "b2b", reasons: ["quotes"] } }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("checkbox", { name: "Something else" }))
    await expect(canvas.getByRole("button", { name: "Continue" })).toHaveAttribute("aria-disabled", "true")
    await userEvent.type(canvas.getByLabelText("What else?"), "Repairs")
    await expect(canvas.getByRole("button", { name: "Continue" })).toHaveAttribute("aria-disabled", "false")
  },
})
/** Answering must move neither the step bar, the buttons nor the picture. Only Continue does. */
export const NothingMovesWhileAnswering = meta.story({
  beforeEach: () => seed({ ...named, welcomeStep: 1, profile: business }),
  play: async ({ canvas, userEvent }) => {
    await canvas.findByRole("heading", { name: "Tell us about your customers" })
    const look = () => ({
      bar: [...document.querySelectorAll<HTMLElement>("[data-slot=step-overview] li > span:first-child > span")].map((e) => e.style.transform),
      top: ["[data-slot=step-overview]", "[data-slot=workspace-preview]", "button[type=submit]"].map((s) => Math.round(document.querySelector(s)?.getBoundingClientRect().top ?? 0)),
      preview: document.querySelector("[data-slot=workspace-preview]")?.textContent,
    })
    const start = look()
    await expect(start.bar).toEqual(["translateX(0%)", "translateX(-50%)", "translateX(-100%)"])
    await userEvent.click(canvas.getByRole("radio", { name: "Both" }))
    for (const box of canvas.getAllByRole("checkbox")) {
      await userEvent.click(box)
      await expect(look()).toEqual(start)
    }
    for (const box of canvas.getAllByRole("checkbox")) {
      await userEvent.click(box)
      await expect(look()).toEqual(start)
    }
  },
})
export const YourProfile = meta.story({ beforeEach: () => seed({ ...named, welcomeStep: 2, profile: { ...demoProfile, role: "" } }) })
export const PhoneTooShort = meta.story({
  beforeEach: () => seed({ ...named, welcomeStep: 2, profile: { ...demoProfile, phone: "123" } }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Go to Home" }))
    await expect(canvas.getByLabelText(/Your phone number/)).toHaveFocus()
    await expect(canvas.getByRole("alert")).toHaveTextContent("too short")
  },
})
export const AllThreeSteps = meta.story({
  beforeEach: () => seed(blank),
  play: async ({ canvas, userEvent }) => {
    // Pressing Continue too early stays put and goes to the unanswered question.
    await userEvent.click(await canvas.findByRole("button", { name: "Continue" }))
    await expect(canvas.getByLabelText("Business name")).toHaveFocus()
    await expect(canvas.getByLabelText("Business name")).toBeInvalid()
    await userEvent.type(canvas.getByLabelText("Business name"), "Tide & Clay")
    await userEvent.selectOptions(canvas.getByLabelText("Industry"), "Shop or online store")
    await userEvent.click(canvas.getByRole("radio", { name: "1-10" }))
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }))
    await expect(await canvas.findByRole("heading", { name: "Tell us about your customers" })).toHaveFocus()
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }))
    await expect(canvas.getByRole("radio", { name: "People (B2C)" })).toHaveFocus()
    await userEvent.click(canvas.getByRole("radio", { name: "People (B2C)" }))
    await userEvent.click(canvas.getByRole("checkbox", { name: "Customer support" }))
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }))
    await userEvent.selectOptions(await canvas.findByLabelText("Your role"), "Owner")
    await expect(canvas.getByRole("button", { name: "Go to Home" })).toHaveAttribute("aria-disabled", "false")
  },
})
export const Mobile = meta.story({ beforeEach: () => seed({ ...named, welcomeStep: 1, profile: { ...business, customers: "b2c", reasons: ["support"] } }), globals: { viewport: { value: "mobile", isRotated: false } } })
