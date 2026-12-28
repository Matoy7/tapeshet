import type { Meta, StoryObj } from "@storybook/react-vite"
import { CaretDown } from "@phosphor-icons/react"
import { FilterTrigger } from "@/components/ui/FilterTrigger"
import { Icon } from "@/components/ui/PhosphorIcon"

const meta = {
  title: "Components/FilterTrigger",
  component: FilterTrigger,
  tags: ["autodocs"],
  args: { count: 0, children: "מקור", iconEnd: <Icon icon={CaretDown} size={14} color="currentColor" /> },
} satisfies Meta<typeof FilterTrigger>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = {}
export const Active: Story = { args: { count: 2 } }
