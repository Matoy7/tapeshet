import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChecklistItemList } from "@/components/ui/ChecklistItemList"
import { SAMPLE_CHECKLIST_ITEMS } from "@/stories/fixtures"

const meta = {
  title: "Components/ChecklistItemList",
  component: ChecklistItemList,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { items: SAMPLE_CHECKLIST_ITEMS, checked: new Set(["i2"]), onToggle: () => {}, variant: "mobile" },
  argTypes: { variant: { control: "inline-radio", options: ["mobile", "desktop"] } },
  decorators: [(Story) => <div className="w-[340px] rounded-lg border border-tafsheet-card-border bg-surface p-3"><Story /></div>],
} satisfies Meta<typeof ChecklistItemList>

export default meta
type Story = StoryObj<typeof meta>

function Interactive({ variant, count }: { variant: "mobile" | "desktop"; count: number }) {
  const [checked, setChecked] = useState<Set<string>>(new Set(["i2"]))
  return (
    <ChecklistItemList
      variant={variant}
      items={SAMPLE_CHECKLIST_ITEMS.slice(0, count)}
      checked={checked}
      onToggle={(id) =>
        setChecked((prev) => {
          const next = new Set(prev)
          if (next.has(id)) next.delete(id)
          else next.add(id)
          return next
        })
      }
    />
  )
}

export const MobileShort: Story = { render: () => <Interactive variant="mobile" count={4} /> }
export const MobileLong: Story = { render: () => <Interactive variant="mobile" count={6} /> }
export const DesktopLongScrolls: Story = { render: () => <Interactive variant="desktop" count={6} /> }
