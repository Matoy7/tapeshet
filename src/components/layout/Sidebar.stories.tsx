import type { Meta, StoryObj } from "@storybook/react-vite"
import { Baby, House, ListChecks, Student, UserCircle, UsersThree } from "@phosphor-icons/react"
import { Sidebar, SidebarFooter, SidebarNav, SidebarSearch, type NavItem } from "@/components/layout/Sidebar"
import { SAMPLE_USER } from "@/stories/fixtures"

const NAV: NavItem[] = [
  { id: "home", label: "בית", icon: House },
  { id: "gear", label: "ציוד לתינוק", icon: Baby },
  { id: "leaving", label: "לפני שיוצאים", icon: ListChecks },
  { id: "names", label: "בחירת שם", icon: Student, count: 120 },
  { id: "professionals", label: "בעלי מקצוע", icon: UsersThree },
  { id: "personal", label: "אזור אישי", icon: UserCircle },
]

const meta = {
  title: "Layout/Sidebar",
  component: Sidebar,
  parameters: { layout: "fullscreen" },
  args: {
    brandName: "טפשת",
    groups: [NAV],
    activeId: "gear",
    userName: SAMPLE_USER.name,
    avatarUrl: SAMPLE_USER.avatarUrl,
    onSelect: () => {},
    onSignOut: () => {},
  },
  // The sidebar is `fixed`; a transform makes this box its containing block.
  decorators: [(Story) => <div style={{ transform: "translateZ(0)", height: 640, width: 1100 }}><Story /></div>],
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

// Hidden below the lg breakpoint (1024px), so open this story at desktop width.
export const Desktop: Story = {}
export const GuestWithUpgrade: Story = { args: { canUpgrade: true, onUpgrade: () => {} } }

const dark = { decorators: [(Story: () => React.JSX.Element) => <div className="w-[264px] bg-primary p-4"><Story /></div>] }

export const Nav: StoryObj<typeof SidebarNav> = {
  ...dark,
  render: () => <SidebarNav groups={[NAV]} activeId="gear" onSelect={() => {}} />,
  parameters: { layout: "centered" },
}
export const FooterDark: StoryObj<typeof SidebarFooter> = {
  ...dark,
  render: () => <SidebarFooter tone="dark" userName={SAMPLE_USER.name} avatarUrl={SAMPLE_USER.avatarUrl} canUpgrade onUpgrade={() => {}} onSignOut={() => {}} />,
  parameters: { layout: "centered" },
}
export const FooterLight: StoryObj<typeof SidebarFooter> = {
  render: () => <SidebarFooter tone="light" userName={SAMPLE_USER.name} avatarUrl={SAMPLE_USER.avatarUrl} onSignOut={() => {}} />,
  parameters: { layout: "centered" },
}
export const Search: StoryObj<typeof SidebarSearch> = {
  render: () => <SidebarSearch placeholder="חיפוש שם" query="" onSearch={() => {}} onClear={() => {}} />,
  parameters: { layout: "centered" },
}
