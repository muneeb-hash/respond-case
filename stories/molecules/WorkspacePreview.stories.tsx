import { Artwork } from "@/components/artwork"
import { WorkspacePreview } from "@/components/workspace-preview"
import preview from "../../.storybook/preview"

const meta = preview.meta({
  component: WorkspacePreview,
  tags: ["autodocs"],
  args: { company: "", questions: [] },
  parameters: { docs: { description: { component: "Fills in as each step after sign-up is finished, not on every click. It keeps one size, filled or not." } } },
  decorators: [(Story) => <div className="relative flex justify-center overflow-hidden rounded-panel p-8"><Artwork tone="dawn" still /><div className="relative flex w-full justify-center"><Story /></div></div>],
})

const questions = ["My order arrived damaged", "How much is delivery?", "Are you open on Sunday?"]

export const Blank = meta.story()
export const Named = meta.story({ args: { company: "Tide & Clay" } })
export const WithQuestions = meta.story({ args: { company: "Tide & Clay", questions } })
export const Complete = meta.story({ args: { company: "Tide & Clay", questions, member: { name: "Maya Chen", role: "Owner" } } })
export const LongName = meta.story({ args: { company: "Bartholomew, Featherstonehaugh and Daughters Ceramics", questions, member: { name: "Bartholomew-Alexander Featherstonehaugh", role: "Customer support" } } })
