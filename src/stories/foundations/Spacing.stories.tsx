import type { Meta, StoryObj } from "@storybook/react-vite"
import { Code, Group, Page } from "./docs"

const meta = { title: "Foundations/Spacing", parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16]

export const Scale: Story = {
  render: () => (
    <Page title="ריווח" intro="יחידת בסיס של 4px. כלי העבודה של Tailwind ממפים אחד לאחד: p-1 הוא 4px, p-4 הוא 16px. אין סולם ריווח שני.">
      <Group title="סולם">
        <ul className="flex flex-col gap-2">
          {STEPS.map((step) => (
            <li key={step} className="flex items-center gap-4 rounded-lg border border-tafsheet-card-border bg-surface px-4 py-2">
              <span className="w-24 shrink-0">
                <Code>{`p-${step}`}</Code>
              </span>
              <span dir="ltr" className="w-14 shrink-0 font-mono text-caption text-content-secondary">
                {step * 4}px
              </span>
              <span aria-hidden className="h-3 rounded-xs bg-primary" style={{ width: step * 4 }} />
            </li>
          ))}
        </ul>
      </Group>
      <Group title="גדלי פקדים">
        <ul className="flex flex-col gap-1.5 text-body-sm text-content-secondary">
          <li>כפתור ושדה: קטן <Code>h-8</Code>, בינוני <Code>h-10</Code>, גדול <Code>h-12</Code></li>
          <li>אזור מגע במובייל: לפחות 44px (<Code>h-11</Code>), בדסקטופ <Code>sm:h-9</Code></li>
        </ul>
      </Group>
    </Page>
  ),
}
