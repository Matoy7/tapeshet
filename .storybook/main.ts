import type { StorybookConfig } from "@storybook/react-vite"

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  // Glob order is sidebar order: foundations first, then base components,
  // layout, and product features.
  stories: [
    "../src/stories/foundations/Overview.stories.tsx",
    "../src/stories/foundations/Colors.stories.tsx",
    "../src/stories/foundations/Typography.stories.tsx",
    "../src/stories/foundations/RadiusAndElevation.stories.tsx",
    "../src/stories/foundations/Spacing.stories.tsx",
    "../src/stories/foundations/Icons.stories.tsx",
    "../src/components/ui/**/*.stories.@(ts|tsx)",
    "../src/components/layout/**/*.stories.@(ts|tsx)",
    "../src/features/**/*.stories.@(ts|tsx)",
  ],
  addons: ["@storybook/addon-docs"],
  staticDirs: [{ from: "../public/assets", to: "/assets" }],
  core: { disableTelemetry: true },
  viteFinal: async (config) => {
    // The site's own vite.config.ts carries Figma Make plugins (head-tag
    // injection, error overlay, kit route). They are for the app shell, not
    // for Storybook's iframe, so drop them here; React, Tailwind and the
    // `@` alias stay.
    // The catalogue ships only the assets it uses (see staticDirs), not all of public/.
    config.publicDir = false
    config.plugins = (config.plugins ?? []).flat().filter((plugin) => {
      const name = plugin && typeof plugin === "object" && "name" in plugin ? String(plugin.name) : ""
      return !name.startsWith("figma-")
    })
    return config
  },
}

export default config
