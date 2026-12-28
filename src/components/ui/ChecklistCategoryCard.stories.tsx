import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Baby } from "@phosphor-icons/react"
import { ChecklistCategoryCard } from "@/components/ui/ChecklistCategoryCard"
import { ChecklistCategoryGrid } from "@/components/ui/ChecklistCategoryGrid"
import { Icon } from "@/components/ui/PhosphorIcon"
import { SAMPLE_CHECKLIST_ITEMS } from "@/stories/fixtures"

const icon = <Icon icon={Baby} size={22} color="currentColor" />

const meta = {
  title: "Components/ChecklistCategoryCard",
  component: ChecklistCategoryCard,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { icon, title: "בגדים נוחים", items: SAMPLE_CHECKLIST_ITEMS.slice(0, 4), checked: new Set(["i1"]), onToggle: () => {} },
  decorators: [(Story) => <div className="w-[360px]"><Story /></div>],
} satisfies Meta<typeof ChecklistCategoryCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const NothingChecked: Story = { args: { checked: new Set() } }
export const LongList: Story = { args: { items: SAMPLE_CHECKLIST_ITEMS } }

export const InGrid: Story = {
  parameters: { layout: "fullscreen" },
  decorators: [(Story) => <div className="w-[1100px] p-4"><Story /></div>],
  render: (args) => {
    const [checked, setChecked] = useState<Set<string>>(new Set(["i1"]))
    const toggle = (id: string) =>
      setChecked((prev) => {
        const next = new Set(prev)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        return next
      })
    return (
      <ChecklistCategoryGrid>
        {["בגדים נוחים", "החתלה", "שינה"].map((title) => (
          <ChecklistCategoryCard key={title} {...args} title={title} checked={checked} onToggle={toggle} />
        ))}
      </ChecklistCategoryGrid>
    )
  },
}
