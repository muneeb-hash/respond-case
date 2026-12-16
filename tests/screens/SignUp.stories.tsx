import Page from "@/app/signup/page"
import { SetupProvider } from "@/lib/setup-store"
import preview from "../../.storybook/preview"
import { screenParams } from "./seed"

const meta = preview.meta({ component: Page, parameters: screenParams("/signup"), decorators: [(Story) => <SetupProvider><Story /></SetupProvider>] })

export const Desktop = meta.story()
export const Mobile = meta.story({ globals: { viewport: { value: "mobile", isRotated: false } } })
