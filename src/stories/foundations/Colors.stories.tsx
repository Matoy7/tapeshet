import type { Meta, StoryObj } from "@storybook/react-vite"
import { Code, Group, Page, useCssVar } from "./docs"

const meta = { title: "Foundations/Colors", parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

type Swatch = { token: string; utility: string; use: string }

const GROUPS: { title: string; note?: string; swatches: Swatch[] }[] = [
  {
    title: "מותג",
    note: "בורדו הוא צבע הפעולה היחיד. ורוד משמש כרקע רך לאייקונים ולמצב נבחר.",
    swatches: [
      { token: "--color-primary", utility: "bg-primary / text-primary", use: "כפתור ראשי, כותרות, סיידבר, מצב נבחר" },
      { token: "--color-primary-hover", utility: "bg-primary-hover", use: "מעבר עכבר על כפתור ראשי" },
      { token: "--color-primary-active", utility: "bg-primary-active", use: "לחיצה על כפתור ראשי" },
      { token: "--color-tafsheet-pink", utility: "bg-tafsheet-pink", use: "מצב נבחר, תגית מועדף" },
      { token: "--color-tafsheet-pink-light", utility: "bg-tafsheet-pink-light", use: "מעבר עכבר, עיגול אייקון" },
      { token: "--color-tafsheet-popular", utility: "bg-tafsheet-popular", use: "תגית פופולרי" },
      { token: "--color-tafsheet-popular-text", utility: "text-tafsheet-popular-text", use: "טקסט על תגית פופולרי" },
    ],
  },
  {
    title: "משטחים",
    swatches: [
      { token: "--color-bg", utility: "bg-bg", use: "רקע הדף (שמנת חמה)" },
      { token: "--color-surface", utility: "bg-surface", use: "כרטיסים, תפריטים, דיאלוגים. תמיד לבן" },
      { token: "--color-surface-muted", utility: "bg-surface-muted", use: "מילוי שקט: צ׳יפים, מעבר עכבר" },
      { token: "--color-surface-hover", utility: "bg-surface-hover", use: "מצב מעבר עכבר" },
      { token: "--color-tafsheet-cream", utility: "bg-tafsheet-cream", use: "שורה לחוצה בתוך כרטיס לבן" },
      { token: "--color-tafsheet-surface-quiet", utility: "bg-tafsheet-surface-quiet", use: "מילוי של אווטאר ריק" },
      { token: "--color-tafsheet-tag-neutral", utility: "bg-tafsheet-tag-neutral", use: "תגיות" },
    ],
  },
  {
    title: "טקסט",
    swatches: [
      { token: "--color-content-primary", utility: "text-content-primary", use: "גוף טקסט וכותרות משנה" },
      { token: "--color-content-secondary", utility: "text-content-secondary", use: "תיאורים, תוויות משניות" },
      { token: "--color-content-muted", utility: "text-content-muted", use: "מקום שמור (placeholder) וטקסט עזר" },
      { token: "--color-content-inverse", utility: "text-content-inverse", use: "טקסט על בורדו" },
    ],
  },
  {
    title: "קווים",
    swatches: [
      { token: "--color-border", utility: "border-border", use: "קו הפרדה כללי" },
      { token: "--color-tafsheet-card-border", utility: "border-tafsheet-card-border", use: "קו היקף של כרטיס (0.5px או 1px)" },
      { token: "--color-border-strong", utility: "border-border-strong", use: "שדות ופקדים" },
      { token: "--color-tafsheet-control-border", utility: "border-tafsheet-control-border", use: "תיבת סימון לא מסומנת" },
      { token: "--color-tafsheet-divider", utility: "bg-tafsheet-divider", use: "קו מפריד עדין בתוך כרטיס" },
      { token: "--color-focus", utility: "outline (גלובלי)", use: "טבעת פוקוס" },
    ],
  },
  {
    title: "מצב",
    note: "צבעי מצב משמשים לשגיאות והתראות בלבד, לא לקישוט.",
    swatches: [
      { token: "--color-danger", utility: "bg-danger / text-danger", use: "שגיאה, מחיקה" },
      { token: "--color-danger-hover", utility: "bg-danger-hover", use: "מעבר עכבר על פעולה הרסנית" },
      { token: "--color-success", utility: "text-success", use: "אישור" },
      { token: "--color-warning", utility: "text-warning", use: "אזהרה" },
    ],
  },
]

function Row({ swatch }: { swatch: Swatch }) {
  const value = useCssVar(swatch.token)
  return (
    <li className="flex items-center gap-4 rounded-lg border border-tafsheet-card-border bg-surface p-3">
      <span
        aria-hidden
        className="size-12 shrink-0 rounded-md border border-tafsheet-card-border"
        style={{ background: `var(${swatch.token})` }}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-body-sm font-medium text-content-primary">{swatch.use}</span>
        <span className="flex flex-wrap items-center gap-2">
          <Code>{swatch.token}</Code>
          <Code>{swatch.utility}</Code>
        </span>
      </div>
      <span dir="ltr" className="shrink-0 font-mono text-caption text-content-secondary">
        {value}
      </span>
    </li>
  )
}

export const Palette: Story = {
  render: () => (
    <Page
      title="צבעים"
      intro="הערכים נקראים מה-CSS הפעיל. כשטוקן משתנה ב-index.css, הדף הזה מתעדכן לבד."
    >
      {GROUPS.map((group) => (
        <Group key={group.title} title={group.title} note={group.note}>
          <ul className="grid grid-cols-1 gap-2 lg:grid-cols-2">
            {group.swatches.map((swatch) => (
              <Row key={swatch.token} swatch={swatch} />
            ))}
          </ul>
        </Group>
      ))}
    </Page>
  ),
}
