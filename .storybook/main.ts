import { defineMain } from "@storybook/nextjs-vite/node"

// Whole screens are tested with the same tools, but they are not part of the component library.
const screens = [{ directory: "../tests/screens", titlePrefix: "Screens", files: "**/*.stories.tsx" }]

export default defineMain({
  stories: [
    "../stories/*.mdx",
    { directory: "../stories/atoms", titlePrefix: "Atoms", files: "**/*.stories.tsx" },
    { directory: "../stories/molecules", titlePrefix: "Molecules", files: "**/*.stories.tsx" },
    ...(process.env.VITEST ? screens : []),
  ],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs", "@storybook/addon-vitest"],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../public"],
})
