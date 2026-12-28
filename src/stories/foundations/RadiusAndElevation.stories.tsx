import type { Meta, StoryObj } from "@storybook/react-vite"
import { Code, Group, Page } from "./docs"

const meta = { title: "Foundations/Radius and elevation", parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const RADII = [
  { utility: "rounded-xs", px: "4px", use: "תיבת סימון, טבעת פוקוס" },
  { utility: "rounded-sm", px: "6px", use: "תגיות וצ׳יפים" },
  { utility: "rounded-md", px: "8px", use: "כפתורים, שדות, משטח בתוך כרטיס" },
  { utility: "rounded-lg", px: "12px", use: "כרטיסים, תפריטים, דיאלוגים" },
  { utility: "rounded-full", px: "עיגול", use: "אווטאר, עיגול אייקון, מונה" },
]

export const Radius: Story = {
  render: () => (
    <Page title="רדיוס וגובה" intro="רדיוס מגיע מסולם קבוע. עיגול מלא שמור לעיגולים אמיתיים בלבד.">
      <Group title="רדיוס פינות">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RADII.map((r) => (
            <li key={r.utility} className="flex items-center gap-4 rounded-lg border border-tafsheet-card-border bg-surface p-4">
              <span aria-hidden className={`size-14 shrink-0 border border-primary bg-tafsheet-pink ${r.utility}`} />
              <span className="flex flex-col gap-1">
                <Code>{r.utility}</Code>
                <span className="text-body-sm font-medium text-content-primary">{r.px}</span>
                <span className="text-caption text-content-secondary">{r.use}</span>
              </span>
            </li>
          ))}
        </ul>
      </Group>
      <Group title="גובה (elevation)" note="כרטיס מצויר רק בקו היקף. צל אומר דבר אחד: המשטח צף מעל הדף.">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-lg border border-tafsheet-card-border bg-surface p-5">
            <span className="text-body font-semibold text-content-primary">כרטיס</span>
            <Code>rounded-lg border border-tafsheet-card-border bg-surface</Code>
            <span className="text-body-sm text-content-secondary">בלי צל</span>
          </div>
          <div className="flex flex-col gap-2 rounded-lg bg-surface p-5 shadow-overlay">
            <span className="text-body font-semibold text-content-primary">משטח צף</span>
            <Code>shadow-overlay</Code>
            <span className="text-body-sm text-content-secondary">תפריט, גיליון תחתון, דיאלוג, מגירה</span>
          </div>
        </div>
      </Group>
      <Group title="קו היקף של כרטיס">
        <div className="flex flex-wrap items-center gap-6 rounded-lg bg-bg p-4">
          <div className="flex flex-col items-center gap-2">
            <span aria-hidden className="h-16 w-28 rounded-lg border-[0.5px] border-tafsheet-card-border bg-surface" />
            <Code>border-[0.5px]</Code>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span aria-hidden className="h-16 w-28 rounded-lg border border-tafsheet-card-border bg-surface" />
            <Code>border</Code>
          </div>
        </div>
      </Group>
    </Page>
  ),
}
