import type { Meta, StoryObj } from "@storybook/react-vite"
import { Baby, ListChecks, Student, UserCircle, UsersThree } from "@phosphor-icons/react"
import { MobileNav, type MobileCategoryItem } from "@/components/layout/MobileNav"
import { SAMPLE_USER } from "@/stories/fixtures"

const CATEGORIES: MobileCategoryItem[] = [
  { id: "names", label: "בחירת שם", icon: Student, onSelect: () => {} },
  { id: "gear", label: "ציוד לתינוק", icon: Baby, onSelect: () => {} },
  { id: "leaving", label: "לפני שיוצאים", icon: ListChecks, onSelect: () => {} },
  { id: "professionals", label: "בעלי מקצוע", icon: UsersThree, onSelect: () => {} },
  { id: "personal", label: "אזור אישי", icon: UserCircle, onSelect: () => {}, disabled: true },
]

const meta = {
  title: "Layout/MobileNav",
  component: MobileNav,
  parameters: { layout: "fullscreen", viewport: { defaultViewport: "mobile1" } },
  args: {
    open: true,
    onClose: () => {},
    categories: CATEGORIES,
    activeCategoryId: "gear",
    userName: SAMPLE_USER.name,
    avatarUrl: SAMPLE_USER.avatarUrl,
    onSignOut: () => {},
  },
} satisfies Meta<typeof MobileNav>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {}
export const GuestWithUpgrade: Story = { args: { canUpgrade: true, onUpgrade: () => {} } }
