import { PersonAvatar } from "@/components/person-avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent, MessageFooter } from "@/components/ui/message"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: Message, tags: ["autodocs"] })

export const BothSides = meta.story({
  render: () => (
    <div className="flex max-w-md flex-col gap-4">
      <Message><MessageAvatar><PersonAvatar name="Sofia Reyes" size="sm" /></MessageAvatar><MessageContent><Bubble variant="secondary"><BubbleContent>Is there parking nearby?</BubbleContent></Bubble><MessageFooter>10:44</MessageFooter></MessageContent></Message>
      <Message align="end"><MessageContent><Bubble align="end"><BubbleContent>Yes, behind the shop.</BubbleContent></Bubble><MessageFooter>You · 10:45</MessageFooter></MessageContent></Message>
    </div>
  ),
})
