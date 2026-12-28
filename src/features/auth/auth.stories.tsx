import type { Meta, StoryObj } from "@storybook/react-vite"
import { AccountMenu } from "@/features/auth/AccountMenu"
import { GuestNameOnboarding } from "@/features/auth/GuestNameOnboarding"
import { LoginScreen } from "@/features/auth/LoginScreen"
import { SAMPLE_USER } from "@/stories/fixtures"

const meta = { title: "Features/Auth", parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const AccountMenuMember: Story = {
  parameters: { layout: "centered" },
  render: () => (
    <div className="h-[260px] w-[320px]">
      <AccountMenu displayName={SAMPLE_USER.name} avatarUrl={SAMPLE_USER.avatarUrl} isGuest={false} onLinkGoogle={() => {}} onSignOut={() => {}} />
    </div>
  ),
}

export const AccountMenuGuest: Story = {
  parameters: { layout: "centered" },
  render: () => (
    <div className="h-[260px] w-[320px]">
      <AccountMenu displayName={SAMPLE_USER.name} avatarUrl={SAMPLE_USER.avatarUrl} isGuest onLinkGoogle={() => {}} onSignOut={() => {}} />
    </div>
  ),
}

export const Login: Story = {
  render: () => (
    <LoginScreen brandName="טפשת" brandTagline="הכול מסודר לקראת התינוק" privacyNote="נשתמש בפרטים שלכם רק כדי להתחבר." />
  ),
}

export const GuestOnboarding: Story = {
  render: () => <GuestNameOnboarding brandName="טפשת" userId="demo-user" onChosen={() => {}} />,
}
