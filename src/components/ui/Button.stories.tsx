import type { Meta, StoryObj } from "@storybook/react-vite"
import { Plus } from "@phosphor-icons/react"
import { Button } from "@/components/ui/Button"
import { Icon } from "@/components/ui/PhosphorIcon"

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "שמירה", variant: "primary", size: "md" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "destructive"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: "secondary" } }
export const Ghost: Story = { args: { variant: "ghost" } }
export const Destructive: Story = { args: { variant: "destructive", children: "מחיקה" } }
export const Disabled: Story = { args: { disabled: true } }
export const WithIcon: Story = {
  args: { iconStart: <Icon icon={Plus} size={16} color="currentColor" />, children: "הוספה" },
}
export const FullWidth: Story = {
  parameters: { layout: "padded" },
  args: { fullWidth: true },
}

export const AllSizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">קטן</Button>
      <Button {...args} size="md">בינוני</Button>
      <Button {...args} size="lg">גדול</Button>
    </div>
  ),
}
