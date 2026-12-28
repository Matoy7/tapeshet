import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Baby, Backpack, Briefcase, Car, Check, Heart, House, MagnifyingGlass, Plus, ShareNetwork, Trash, User, X,
} from "@phosphor-icons/react"
import { Icon } from "@/components/ui/PhosphorIcon"
import { assets, type AssetKey } from "@/lib/assets"
import { Code, Group, Page } from "./docs"

const meta = { title: "Foundations/Icons", parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const SAMPLE = [
  ["Baby", Baby], ["Backpack", Backpack], ["Briefcase", Briefcase], ["Car", Car], ["Check", Check], ["Heart", Heart],
  ["House", House], ["MagnifyingGlass", MagnifyingGlass], ["Plus", Plus], ["ShareNetwork", ShareNetwork],
  ["Trash", Trash], ["User", User], ["X", X],
] as const

const ILLUSTRATIONS: AssetKey[] = [
  "brainMascot", "brainMascotCheerful", "emptyStateBrain", "heroBrainLogo", "logoStacked", "guestAvatar",
  "homeNames", "homeBabyGear", "homeBirthBag", "homeLeaving", "homeProfessionals", "homePersonalArea",
]

export const Library: Story = {
  render: () => (
    <Page title="אייקונים ואיורים" intro="אייקונים חדשים רק מ-Phosphor, דרך העטיפה Icon. איורי מותג ומסקוט הם קבצים אמיתיים מפרויקט העיצוב ולא מוחלפים באייקונים.">
      <Group title="Phosphor" note="משקל ברירת מחדל regular. fill לפעולה פעילה. הצבע יורש מהטקסט (currentColor).">
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">
          {SAMPLE.map(([name, Glyph]) => (
            <li key={name} className="flex flex-col items-center gap-2 rounded-lg border border-tafsheet-card-border bg-surface p-3">
              <span className="text-primary">
                <Icon icon={Glyph} size={24} color="currentColor" />
              </span>
              <span dir="ltr" className="text-caption text-content-secondary">{name}</span>
            </li>
          ))}
        </ul>
      </Group>
      <Group title="גדלים">
        <div className="flex items-end gap-6 rounded-lg border border-tafsheet-card-border bg-surface p-4 text-primary">
          {[12, 16, 20, 24, 32].map((size) => (
            <span key={size} className="flex flex-col items-center gap-1">
              <Icon icon={Heart} size={size} color="currentColor" />
              <Code>{size}</Code>
            </span>
          ))}
        </div>
      </Group>
      <Group title="משקלים">
        <div className="flex items-center gap-6 rounded-lg border border-tafsheet-card-border bg-surface p-4 text-primary">
          {(["regular", "bold", "fill"] as const).map((weight) => (
            <span key={weight} className="flex flex-col items-center gap-1">
              <Icon icon={Heart} size={24} color="currentColor" weight={weight} />
              <Code>{weight}</Code>
            </span>
          ))}
        </div>
      </Group>
      <Group title="איורי מותג">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {ILLUSTRATIONS.map((key) => (
            <li key={key} className="flex flex-col items-center gap-2 rounded-lg border border-tafsheet-card-border bg-surface p-3">
              <img src={assets[key]} alt="" className="size-24 object-contain" />
              <Code>{`assets.${key}`}</Code>
            </li>
          ))}
        </ul>
      </Group>
    </Page>
  ),
}
