import type { Meta, StoryObj } from "@storybook/react-vite"
import { Code, Group, Page } from "./docs"

const meta = { title: "Foundations/Overview", parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const RULES: { rule: string; detail: string }[] = [
  { rule: "טוקנים בלבד", detail: "צבע, רדיוס, צל וגובה פקד באים מהטוקנים ב-src/index.css. לא כותבים ערך קשיח בקומפוננטה." },
  { rule: "מקור אחד", detail: "כל טוקן מוגדר פעם אחת ב-@theme. Tailwind הופך אותו לכלי עבודה (bg-surface, text-content-secondary, rounded-lg)." },
  { rule: "פלטה סגורה", detail: "בורדו, שמנת, ורוד ונייטרלים חמים. בלי כחול, ירוק, צהוב, סגול, שחור טהור או גרדיאנט." },
  { rule: "RTL תמיד", detail: "משתמשים בתכונות לוגיות (ps-, pe-, text-start, ms-, me-) ולא ב-left ו-right." },
  { rule: "אייקונים", detail: "Phosphor Icons בלבד. איורי מותג ומסקוט לא מוחלפים באייקונים." },
  { rule: "כרטיס", detail: "רקע לבן, קו היקף דק, בלי צל. צל שייך רק לדברים שצפים מעל הדף." },
]

export const Principles: Story = {
  render: () => (
    <Page
      title="מערכת העיצוב של טפשת"
      intro="מקור אחד לכל החלטות העיצוב במוצר. הדפים כאן קוראים את הערכים ישירות מה-CSS הפעיל, כך שאין עותק שיכול להתיישן."
    >
      <Group title="כללי יסוד">
        <ul className="flex flex-col gap-2">
          {RULES.map((item) => (
            <li key={item.rule} className="flex flex-col gap-0.5 rounded-lg border border-tafsheet-card-border bg-surface p-4">
              <span className="text-body font-semibold text-primary">{item.rule}</span>
              <span className="text-body-sm text-content-secondary">{item.detail}</span>
            </li>
          ))}
        </ul>
      </Group>
      <Group title="איפה מה נמצא">
        <ul className="flex flex-col gap-1.5 text-body-sm text-content-secondary">
          <li>
            טוקנים: <Code>src/index.css</Code>
          </li>
          <li>
            רכיבי בסיס: <Code>src/components/ui</Code>
          </li>
          <li>
            מבנה עמוד: <Code>src/components/layout</Code>
          </li>
          <li>
            מסכים ורכיבי מוצר: <Code>src/features</Code>
          </li>
        </ul>
      </Group>
    </Page>
  ),
}
