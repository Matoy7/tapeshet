import type { Meta, StoryObj } from "@storybook/react-vite"
import { Icon } from "@/components/ui/Icon"
import { assets } from "@/lib/assets"

const meta = {
  title: "Components/Icon (asset)",
  component: Icon,
  tags: ["autodocs"],
  args: { src: assets.iconHeart, size: "md" },
  argTypes: { size: { control: "inline-radio", options: ["xs", "sm", "md", "lg"] } },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      {(["xs", "sm", "md", "lg"] as const).map((size) => (
        <Icon key={size} {...args} size={size} />
      ))}
    </div>
  ),
}
