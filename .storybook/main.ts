import { defineMain } from "@storybook/nextjs-vite/node"

// Whole screens and the parts that belong to one screen run through the same tests.
// They stay out of the sidebar, so the library shows only what other teams should reuse.
const testsOnly = [
  { directory: "../tests/components", titlePrefix: "Parts", files: "**/*.stories.tsx" },
  { directory: "../tests/screens", titlePrefix: "Screens", files: "**/*.stories.tsx" },
]

// In the order someone meets them in setup, not by alphabet.
const core = ["StepList", "StepOverview", "StepPanel", "ChoiceGroup", "ChannelCard", "StatusBanner", "ErrorWithRetry"]

export default defineMain({
  stories: [
    ...core.map((name) => ({ directory: "../stories/components", titlePrefix: "Components", files: `${name}.@(mdx|stories.tsx)` })),
    { directory: "../stories/atoms", titlePrefix: "Atoms", files: "**/*.stories.tsx" },
    ...(process.env.VITEST ? testsOnly : []),
  ],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs", "@storybook/addon-vitest"],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],
})
