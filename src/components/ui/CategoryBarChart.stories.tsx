import type { Meta, StoryObj } from "@storybook/react-vite"
import { CategoryBarChart } from "@/components/ui/CategoryBarChart"

const meta = {
  title: "Components/CategoryBarChart",
  component: CategoryBarChart,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    bars: [
      { id: "a", label: "בגדים", percent: 80, color: "#5b0f2a" },
      { id: "b", label: "החתלה", percent: 50, color: "#a65f70" },
      { id: "c", label: "שינה", percent: 20, color: "#d8a7b1" },
    ],
  },
  decorators: [(Story) => <div className="w-[340px]"><Story /></div>],
} satisfies Meta<typeof CategoryBarChart>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
