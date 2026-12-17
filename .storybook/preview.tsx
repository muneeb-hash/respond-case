import addonA11y from "@storybook/addon-a11y"
import addonDocs from "@storybook/addon-docs"
import { definePreview } from "@storybook/nextjs-vite"
import { useEffect } from "react"

import "../app/globals.css"
import { cleanCode } from "./clean-code"

const fontStack =
  'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    theme: {
      description: "Colour theme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  // STORYBOOK_THEME=dark runs the story tests in the dark theme.
  initialGlobals: { theme: import.meta.env.STORYBOOK_THEME ?? "light" },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme ?? "light"
      useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark")
      }, [theme])
      useEffect(() => {
        // On the root, so popovers and sheets rendered outside the story get it too.
        document.documentElement.style.setProperty("--font-ui", fontStack)
      }, [])
      return (
        <div className="bg-background font-sans text-foreground">
          <Story />
        </div>
      )
    },
  ],
  parameters: {
    layout: "padded",
    docs: { source: { transform: cleanCode } },
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    viewport: {
      options: {
        mobile: { name: "Mobile", styles: { width: "390px", height: "844px" } },
        laptop: { name: "Small laptop", styles: { width: "1120px", height: "800px" } },
        tablet: { name: "Tablet", styles: { width: "768px", height: "1024px" } },
      },
    },
    a11y: { test: "error" },
  },
})
