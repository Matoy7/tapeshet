import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/Button"
import { Modal } from "@/components/ui/Modal"

const meta = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { open: false, onClose: () => {}, title: "", children: null },
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

function Demo({ withFooter }: { withFooter: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>פתיחת דיאלוג</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="למחוק את הרשימה?"
        description="הפעולה לא ניתנת לביטול."
        footer={
          withFooter ? (
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>ביטול</Button>
              <Button variant="destructive" onClick={() => setOpen(false)}>מחיקה</Button>
            </>
          ) : undefined
        }
      >
        <p className="text-body text-content-secondary">כל הפריטים שסומנו יוסרו מהאזור האישי.</p>
      </Modal>
    </>
  )
}

export const WithFooter: Story = { render: () => <Demo withFooter /> }
export const ContentOnly: Story = { render: () => <Demo withFooter={false} /> }
