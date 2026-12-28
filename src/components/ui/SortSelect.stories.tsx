import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { SortSelect } from "@/components/ui/SortSelect"

const OPTIONS = [
  { value: "rating", label: "דירוג" },
  { value: "price", label: "מחיר" },
  { value: "distance", label: "מרחק" },
]

const meta = {
  title: "Components/SortSelect",
  component: SortSelect,
  tags: ["autodocs"],
  args: { value: "rating", options: OPTIONS, onChange: () => {} },
} satisfies Meta<typeof SortSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value)
    return <SortSelect {...args} value={value} onChange={setValue} />
  },
}
