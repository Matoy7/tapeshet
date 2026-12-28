import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "@/components/ui/Badge"

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "פופולרי", variant: "neutral" },
  argTypes: { variant: { control: "inline-radio", options: ["neutral", "accent", "success", "warning", "danger"] } },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = {}
export const Accent: Story = { args: { variant: "accent" } }
export const Success: Story = { args: { variant: "success", children: "הושלם" } }
export const Warning: Story = { args: { variant: "warning", children: "בהמתנה" } }
export const Danger: Story = { args: { variant: "danger", children: "שגיאה" } }
