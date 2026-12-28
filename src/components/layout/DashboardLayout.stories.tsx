import type { Meta, StoryObj } from "@storybook/react-vite"
import { Baby, House, ListChecks } from "@phosphor-icons/react"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { DesktopScreenHeader } from "@/components/layout/DesktopScreenHeader"
import { ChecklistCategoryCard } from "@/components/ui/ChecklistCategoryCard"
import { ChecklistCategoryGrid } from "@/components/ui/ChecklistCategoryGrid"
import { Icon } from "@/components/ui/PhosphorIcon"
import { assets } from "@/lib/assets"
import { SAMPLE_CHECKLIST_ITEMS, SAMPLE_USER } from "@/stories/fixtures"

const meta = {
  title: "Layout/DashboardLayout",
  component: DashboardLayout,
  parameters: { layout: "fullscreen" },
  args: {
    brandName: "טפשת",
    navGroups: [[
      { id: "home", label: "בית", icon: House },
      { id: "gear", label: "ציוד לתינוק", icon: Baby },
      { id: "leaving", label: "לפני שיוצאים", icon: ListChecks },
    ]],
    activeNavId: "gear",
    mobileCategories: [],
    activeMobileCategoryId: "gear",
    userName: SAMPLE_USER.name,
    avatarUrl: SAMPLE_USER.avatarUrl,
    onSelectNav: () => {},
    onSignOut: () => {},
    children: null,
  },
  // `fixed` sidebar: contain it so the page fits the canvas.
  decorators: [(Story) => <div style={{ transform: "translateZ(0)", minHeight: 720 }}><Story /></div>],
} satisfies Meta<typeof DashboardLayout>

export default meta
type Story = StoryObj<typeof meta>

// Sidebar shows from 1024px. Open at desktop width.
export const WithChecklistScreen: Story = {
  render: (args) => (
    <DashboardLayout {...args}>
      <DesktopScreenHeader image={assets.homeBabyGear} title="ציוד לתינוק" subtitle="כל מה שצריך לשבועות הראשונים" progressLabel="1 מתוך 12 הושלמו" />
      <ChecklistCategoryGrid>
        {["בגדים נוחים", "החתלה", "שינה"].map((title) => (
          <ChecklistCategoryCard
            key={title}
            icon={<Icon icon={Baby} size={22} color="currentColor" />}
            title={title}
            items={SAMPLE_CHECKLIST_ITEMS.slice(0, 4)}
            checked={new Set(["i1"])}
            onToggle={() => {}}
          />
        ))}
      </ChecklistCategoryGrid>
    </DashboardLayout>
  ),
}
