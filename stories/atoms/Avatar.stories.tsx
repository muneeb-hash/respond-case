import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Avatar, tags: ["autodocs"] })

export const Initials = meta.story({ render: () => <Avatar><AvatarFallback>JL</AvatarFallback></Avatar> })
