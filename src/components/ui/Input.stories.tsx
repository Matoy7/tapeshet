import type { Meta, StoryObj } from "@storybook/react-vite"
import { MagnifyingGlass } from "@phosphor-icons/react"
import { Input } from "@/components/ui/Input"
import { Icon } from "@/components/ui/PhosphorIcon"

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { label: "שם", placeholder: "הקלידו שם", inputSize: "md" },
  argTypes: { inputSize: { control: "inline-radio", options: ["sm", "md", "lg"] } },
  decorators: [(Story) => <div className="w-[320px]"><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: "אפשר להחליף בכל שלב" } }
export const WithError: Story = { args: { error: "צריך להקליד שם", defaultValue: "" } }
export const Disabled: Story = { args: { disabled: true, defaultValue: "נועה" } }
export const WithIcon: Story = {
  args: { label: undefined, placeholder: "חיפוש שם", iconStart: <Icon icon={MagnifyingGlass} size={18} color="currentColor" /> },
}
export const WithCounter: Story = {
  args: { defaultValue: "נועה", trailing: <span className="text-caption text-content-muted">4/30</span> },
}
