import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/Button"
import { Section } from "@/components/layout/Section"
import { assets } from "@/lib/assets"

const meta = {
  title: "Layout/Section",
  component: Section,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    title: "בחירת שם",
    description: "מצאו שם שמרגיש נכון",
    children: <div className="rounded-lg border border-tafsheet-card-border bg-surface p-4 text-body text-content-secondary">תוכן הסקשן</div>,
  },
  decorators: [(Story) => <div className="w-[520px]"><Story /></div>],
} satisfies Meta<typeof Section>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithActions: Story = { args: { actions: <Button size="sm">הוספה</Button> } }
export const MobileHero: Story = {
  args: { mobileTitle: "שמות לתינוק", mobileImage: assets.homeNames },
  parameters: { viewport: { defaultViewport: "mobile1" } },
}
