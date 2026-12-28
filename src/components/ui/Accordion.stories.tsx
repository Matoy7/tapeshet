import type { Meta, StoryObj } from "@storybook/react-vite"
import { Baby } from "@phosphor-icons/react"
import { AccordionItem } from "@/components/ui/Accordion"
import { Icon } from "@/components/ui/PhosphorIcon"

const meta = {
  title: "Components/Accordion",
  component: AccordionItem,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    icon: <Icon icon={Baby} size={22} color="currentColor" />,
    title: "בגדים נוחים",
    subtitle: "בגדי גוף, תחתונים, גרביים ועוד",
    badge: <span className="rounded-full bg-tafsheet-pink px-2 py-0.5 text-label font-semibold text-primary">2/6</span>,
    children: <p className="px-3.5 pb-3.5 text-body text-content-secondary">תוכן שנפתח ונסגר בתנועה רכה.</p>,
  },
  decorators: [(Story) => <div className="w-[380px]"><Story /></div>],
} satisfies Meta<typeof AccordionItem>

export default meta
type Story = StoryObj<typeof meta>

export const Closed: Story = {}
export const Open: Story = { args: { defaultOpen: true } }
export const WithoutSubtitle: Story = { args: { subtitle: undefined } }
