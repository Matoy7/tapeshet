import type { Meta, StoryObj } from "@storybook/react-vite"
import { FilterChip } from "@/components/ui/FilterChip"

const meta = {
  title: "Components/FilterChip",
  component: FilterChip,
  tags: ["autodocs"],
  args: { label: "עברי", removeLabel: "הסרת הסינון עברי", onRemove: () => {} },
} satisfies Meta<typeof FilterChip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Row: Story = {
  render: (args) => (
    <div className="flex gap-2">
      {["עברי", "קלאסי", "אור"].map((label) => (
        <FilterChip key={label} {...args} label={label} removeLabel={`הסרת ${label}`} />
      ))}
    </div>
  ),
}
