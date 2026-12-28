import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/Button"
import { EmptyState } from "@/components/ui/EmptyState"
import { assets } from "@/lib/assets"

const meta = {
  title: "Components/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { title: "לא מצאנו שמות", description: "נסו לשנות את הסינון." },
  decorators: [(Story) => <div className="w-[420px]"><Story /></div>],
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const TextOnly: Story = {}
export const WithIllustration: Story = { args: { image: assets.emptyStateBrain, title: "עוד לא שמרתם כלום", description: "פריטים שתסמנו יופיעו כאן." } }
export const WithAction: Story = { args: { action: <Button size="sm">ניקוי סינון</Button> } }
