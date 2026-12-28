import type { Meta, StoryObj } from "@storybook/react-vite"
import { CheckMark } from "@/components/ui/CheckMark"

const meta = {
  title: "Components/CheckMark",
  component: CheckMark,
  tags: ["autodocs"],
  args: { checked: false, size: "md" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md"] } },
} satisfies Meta<typeof CheckMark>

export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = {}
export const Checked: Story = { args: { checked: true } }
export const Small: Story = { args: { size: "sm", checked: true } }
