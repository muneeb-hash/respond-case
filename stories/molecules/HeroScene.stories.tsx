import { HeroScene } from "@/components/hero-scene"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: HeroScene,
  tags: ["autodocs"],
  args: { className: "min-h-[46rem] max-w-3xl" },
  parameters: { docs: { description: { component: "The sign-up picture. One exchange from question to booking, built from the product's own pieces." } } },
})

export const Default = meta.story()
