import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import preview from "../../.storybook/preview"

const meta = preview.meta({ component: NativeSelect, tags: ["autodocs"], decorators: [(Story) => <div className="flex max-w-sm flex-col gap-4"><Story /></div>] })

export const States = meta.story({
  render: () => (
    <>
      <NativeSelect aria-label="Country"><NativeSelectOption>Malaysia +60</NativeSelectOption><NativeSelectOption>Singapore +65</NativeSelectOption></NativeSelect>
      <NativeSelect aria-label="Invalid country" aria-invalid><NativeSelectOption>Choose one</NativeSelectOption></NativeSelect>
      <NativeSelect aria-label="Disabled country" disabled><NativeSelectOption>Malaysia +60</NativeSelectOption></NativeSelect>
    </>
  ),
})
