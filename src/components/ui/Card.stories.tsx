import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/Button"
import { Card, CardFooter, CardHeader } from "@/components/ui/Card"

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { variant: "default", padding: "md", children: null },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "accent"] },
    padding: { control: "inline-radio", options: ["md", "lg"] },
  },
  decorators: [(Story) => <div className="w-[360px]"><Story /></div>],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

const render: Story["render"] = (args) => (
    <Card {...args}>
      <CardHeader title="ציוד לתינוק" description="כל מה שצריך לשבועות הראשונים" />
      <p className="text-body text-content-secondary">התוכן של הכרטיס. לבן, עם קו היקף דק ובלי צל.</p>
      <CardFooter>
        <Button size="sm">פתיחה</Button>
      </CardFooter>
    </Card>
  )

export const Default: Story = { render }
export const Accent: Story = { render, args: { variant: "accent" } }
export const Interactive: Story = { render, args: { interactive: true } }
export const LargePadding: Story = { render, args: { padding: "lg" } }
