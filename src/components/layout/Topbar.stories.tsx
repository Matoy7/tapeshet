import type { Meta, StoryObj } from "@storybook/react-vite"
import { Topbar } from "@/components/layout/Topbar"
import { SAMPLE_USER } from "@/stories/fixtures"

const meta = {
  title: "Layout/Topbar",
  component: Topbar,
  parameters: { layout: "fullscreen", viewport: { defaultViewport: "mobile1" } },
  args: {
    avatarUrl: SAMPLE_USER.avatarUrl,
    displayName: SAMPLE_USER.name,
    isGuest: false,
    onOpenNav: () => {},
    onLinkGoogle: () => {},
    onSignOut: () => {},
  },
} satisfies Meta<typeof Topbar>

export default meta
type Story = StoryObj<typeof meta>

// Mobile header: menu on one side, account on the other. Hidden at lg and up.
export const Member: Story = {}
export const Guest: Story = { args: { isGuest: true } }
