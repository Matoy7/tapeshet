import type { Preview } from "@storybook/react-vite"
import "../src/index.css"

/**
 * Every story renders the way the product does: Hebrew, right-to-left, on the
 * page background. Cards are white, so the page tone is what makes them read.
 */
const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: { expanded: true, sort: "requiredFirst" },
    backgrounds: { disabled: true },
    docs: { toc: true },
  },
  decorators: [
    (Story) => (
      <div dir="rtl" lang="he" className="bg-bg font-sans text-content-primary" style={{ padding: 24 }}>
        <Story />
      </div>
    ),
  ],
}

export default preview
