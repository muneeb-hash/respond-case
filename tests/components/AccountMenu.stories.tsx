import { expect, fn, screen, waitFor } from "storybook/test"

import { AccountMenu } from "@/components/account-menu"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: AccountMenu,
  args: { workspace: "Tide & Clay", userName: "Maya Chen", userEmail: "maya@tideandclay.co", trialDaysLeft: 7, theme: "light", onThemeChange: fn(), helpHref: "https://respond.io/help" },
  parameters: { docs: { description: { component: "Which business this is, at the foot of the sidebar. It opens upwards: the person, the theme and help." } } },
  decorators: [(Story) => <div className="flex h-80 w-56 flex-col justify-end"><Story /></div>],
})

export const Closed = meta.story()
export const Open = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Account: Tide & Clay/ }))
    await userEvent.click(await screen.findByRole("menuitemradio", { name: "Dark" }))
    await expect(args.onThemeChange).toHaveBeenCalledWith("dark")
    // The menu fades in, so give it a moment.
    await waitFor(() => expect(screen.getByRole("menuitem", { name: "Help center" })).toBeVisible())
  },
})
export const AfterTheTrial = meta.story({ args: { trialDaysLeft: undefined } })
export const LongNames = meta.story({ args: { workspace: "Northwind Traders International Holdings" } })
