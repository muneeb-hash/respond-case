import path from "node:path"
import { fileURLToPath } from "node:url"

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vitest/config"

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Every story is a test: it must render, pass its play function and its accessibility checks.
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        // Pre-bundled up front. Otherwise Vite reloads mid-run and whole files are silently missed.
        optimizeDeps: {
          include: ["@storybook/addon-a11y", "@storybook/addon-a11y/preview", "@storybook/addon-docs", "@storybook/nextjs-vite"],
        },
        plugins: [storybookTest({ configDir: path.join(dirname, ".storybook") })],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({ launchOptions: { channel: "chrome" } }),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
})
