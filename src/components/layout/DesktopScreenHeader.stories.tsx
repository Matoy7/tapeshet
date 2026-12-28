import type { Meta, StoryObj } from "@storybook/react-vite"
import { ShareNetwork, UserCircle } from "@phosphor-icons/react"
import { Button } from "@/components/ui/Button"
import { DesktopScreenHeader } from "@/components/layout/DesktopScreenHeader"
import { Icon } from "@/components/ui/PhosphorIcon"
import { assets } from "@/lib/assets"

const meta = {
  title: "Layout/DesktopScreenHeader",
  component: DesktopScreenHeader,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: { title: "ציוד לתינוק", subtitle: "כל מה שצריך לשבועות הראשונים", image: assets.homeBabyGear },
  decorators: [(Story) => <div className="w-[900px] p-6"><Story /></div>],
} satisfies Meta<typeof DesktopScreenHeader>

export default meta
type Story = StoryObj<typeof meta>

// This header is the desktop counterpart of a mobile hero, so it is shown at sm and up.
export const WithImageAndProgress: Story = { args: { progressLabel: "3 מתוך 12 הושלמו" } }
export const WithIcon: Story = {
  args: { image: undefined, icon: <Icon icon={UserCircle} size={26} color="currentColor" />, title: "אזור אישי", subtitle: "כל מה ששמרתם במקום אחד" },
}
export const WithAction: Story = {
  args: {
    image: undefined,
    icon: <Icon icon={UserCircle} size={26} color="currentColor" />,
    title: "אזור אישי",
    subtitle: "כל מה ששמרתם במקום אחד",
    action: (
      <Button size="sm" iconStart={<Icon icon={ShareNetwork} size={16} color="currentColor" />}>
        שיתוף
      </Button>
    ),
  },
}
