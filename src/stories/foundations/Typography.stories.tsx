import type { Meta, StoryObj } from "@storybook/react-vite"
import { Code, Group, Page } from "./docs"

const meta = { title: "Foundations/Typography", parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const SCALE: { utility: string; size: string; use: string; sample: string }[] = [
  { utility: "text-display", size: "34 / 36", use: "כותרת פתיחה", sample: "ברוכים הבאים לטפשת" },
  { utility: "text-page-title", size: "24 / 32", use: "כותרת מסך", sample: "ציוד לתינוק" },
  { utility: "text-section-title", size: "20 / 28", use: "כותרת אזור", sample: "בגדים ואריזה" },
  { utility: "text-card-title", size: "17 / 24", use: "כותרת כרטיס", sample: "בגדים נוחים" },
  { utility: "text-body-lg", size: "16 / 24", use: "גוף גדול", sample: "כל מה שצריך לפני שיוצאים הביתה" },
  { utility: "text-body", size: "15 / 22", use: "גוף טקסט", sample: "כל מה שצריך לפני שיוצאים הביתה" },
  { utility: "text-body-sm", size: "14 / 20", use: "תיאור, תווית פקד", sample: "כל מה שצריך לפני שיוצאים הביתה" },
  { utility: "text-label", size: "13 / 18", use: "תגית, מונה", sample: "3 מתוך 8 הושלמו" },
  { utility: "text-caption", size: "12 / 16", use: "הערת שוליים", sample: "עודכן לאחרונה" },
]

export const Scale: Story = {
  render: () => (
    <Page title="טיפוגרפיה" intro="שני פונטים: Rubik לכל הטקסט, ו-Alef לשמות ולשם המותג. ההיררכיה נבנית מגודל וצבע, לא ממשקל כבד (משקלים 400 עד 600).">
      <Group title="משפחות פונטים">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1 rounded-lg border border-tafsheet-card-border bg-surface p-4">
            <span className="font-sans text-page-title font-medium text-primary">Rubik אבגד</span>
            <Code>font-sans</Code>
            <span className="text-body-sm text-content-secondary">כל הממשק</span>
          </div>
          <div className="flex flex-col gap-1 rounded-lg border border-tafsheet-card-border bg-surface p-4">
            <span className="font-display text-page-title font-bold text-primary">Alef אבגד</span>
            <Code>font-display</Code>
            <span className="text-body-sm text-content-secondary">שמות, שם המותג</span>
          </div>
        </div>
      </Group>
      <Group title="סולם גדלים" note="גודל / גובה שורה בפיקסלים.">
        <ul className="flex flex-col gap-2">
          {SCALE.map((row) => (
            <li
              key={row.utility}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded-lg border border-tafsheet-card-border bg-surface p-4"
            >
              <span className={`${row.utility} font-medium text-content-primary`}>{row.sample}</span>
              <span className="flex items-center gap-3">
                <span className="text-body-sm text-content-secondary">{row.use}</span>
                <Code>{row.utility}</Code>
                <span dir="ltr" className="font-mono text-caption text-content-muted">
                  {row.size}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Group>
      <Group title="משקלים">
        <div className="flex flex-wrap gap-6 rounded-lg border border-tafsheet-card-border bg-surface p-4 text-body-lg">
          <span className="font-normal">רגיל 400</span>
          <span className="font-medium">בינוני 500</span>
          <span className="font-semibold">מודגש למחצה 600</span>
        </div>
      </Group>
    </Page>
  ),
}
