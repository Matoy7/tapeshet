import type { Meta, StoryObj } from "@storybook/react-vite"
import { DonutChart } from "@/components/ui/DonutChart"

const meta = {
  title: "Components/DonutChart",
  component: DonutChart,
  tags: ["autodocs"],
  args: {
    segments: [
      { id: "a", label: "בגדים", count: 6, color: "#5b0f2a" },
      { id: "b", label: "החתלה", count: 4, color: "#a65f70" },
      { id: "c", label: "שינה", count: 3, color: "#d8a7b1" },
    ],
    center: { value: 13, caption: "פריטים בסך הכל" },
  },
} satisfies Meta<typeof DonutChart>

export default meta
type Story = StoryObj<typeof meta>

export const WithCenter: Story = {}
export const WithoutCenter: Story = { args: { center: undefined } }
