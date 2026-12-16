import { LockIcon } from "lucide-react"

import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: InputGroup, tags: ["autodocs"], decorators: [(Story) => <div className="flex max-w-sm flex-col gap-4"><Story /></div>] })

export const States = meta.story({
  render: () => (
    <>
      <InputGroup><InputGroupInput aria-label="Token" placeholder="Bot token" /><InputGroupAddon><LockIcon /></InputGroupAddon></InputGroup>
      <InputGroup><InputGroupInput aria-label="Website" placeholder="tideandclay.co" /><InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon></InputGroup>
      <InputGroup><InputGroupInput aria-label="Invalid token" aria-invalid defaultValue="123" /><InputGroupAddon><LockIcon /></InputGroupAddon></InputGroup>
      <InputGroup><InputGroupInput aria-label="Disabled token" disabled placeholder="Disabled" /><InputGroupAddon><LockIcon /></InputGroupAddon></InputGroup>
    </>
  ),
})
