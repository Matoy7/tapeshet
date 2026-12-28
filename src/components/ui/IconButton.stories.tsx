import type { Meta, StoryObj } from "@storybook/react-vite"
import { Heart } from "@phosphor-icons/react"
import { IconButton } from "@/components/ui/IconButton"
import { Icon } from "@/components/ui/PhosphorIcon"

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: { label: "הוספה למועדפים", variant: "secondary", size: "md", children: <Icon icon={Heart} size={20} color="currentColor" /> },
  argTypes: {
    variant: { control: "inline-radio", options: ["secondary", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Secondary: Story = {}
export const Ghost: Story = { args: { variant: "ghost" } }
export const Disabled: Story = { args: { disabled: true } }
export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <IconButton key={size} {...args} size={size} />
      ))}
    </div>
  ),
}
