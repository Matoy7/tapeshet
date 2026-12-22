import { rampAt, rampStep } from "@/lib/colorRamp"

/**
 * Tafeshet Chart System — shared design tokens.
 *
 * The one place every chart in the product reads its non-color visual
 * decisions from (grid, ticks, typography), so a future third chart looks
 * like a sibling of these two rather than a fresh design. Colors themselves
 * stay in colorRamp.ts (the brand pink→burgundy ramp) and are re-exported
 * here so a chart file only ever imports from `chartTheme`.
 */
export { rampAt, rampStep }

/** Hairline grid/axis strokes — same token as card borders elsewhere
 * (`--color-tafsheet-border`), so a chart's grid reads as "part of this
 * card", never as a heavier, separately-designed element. */
export const CHART_GRID_STROKE = "#f0e8e0"

/** Axis tick / secondary label color — `--color-tafsheet-text-muted`. */
export const CHART_TICK_COLOR = "#76676a"

/** Primary on-chart label color (in-slice %, bar % labels) when sitting on
 * a light fill — `--color-tafsheet-text-primary`. */
export const CHART_LABEL_COLOR = "#35252a"

/** Standard sRGB relative luminance (WCAG). */
function relativeLuminance(hex: string): number {
  const normalized = hex.replace("#", "")
  const value = normalized.length === 3
    ? normalized.split("").map((c) => c + c).join("")
    : normalized
  const [r, g, b] = [0, 2, 4].map((i) => {
    const channel = parseInt(value.slice(i, i + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Dark or white text on a ramp fill, whichever contrasts more with it. */
export function getOnFillLabelColor(fill: string): string {
  const luminance = relativeLuminance(fill) + 0.05
  const onDark = 1.05 / luminance
  const onLight = luminance / (relativeLuminance(CHART_LABEL_COLOR) + 0.05)
  return onLight > onDark ? CHART_LABEL_COLOR : "#ffffff"
}

/** The pink-light end of the ramp is close enough to white that a fill
 * there vanishes into the white card behind it. Fills this light get a
 * hairline edge (below) so every slice/swatch keeps a visible boundary —
 * the same luminance scale the label check uses. */
export function isNearWhiteFill(fill: string): boolean {
  return relativeLuminance(fill) > 0.7
}

/** Hairline edge for near-white fills — a light step of the brand ramp
 * itself (dusty pink), not a new color, so the slice reads as "palest pink
 * with a soft outline" rather than "boxed in". */
export const CHART_LIGHT_FILL_EDGE = rampAt(0.22)

export const CHART_FONT_FAMILY = "var(--font-sans)"

/** Shared tick typography, spread directly onto a Recharts `<XAxis tick={{...}} />`.
 * 16px — the page's own text-size floor — kept visually subtle through
 * muted color and weight (see individual chart usage) rather than through
 * being too small to read. */
export const CHART_TICK_STYLE = {
  fill: CHART_TICK_COLOR,
  fontSize: 16,
  fontFamily: CHART_FONT_FAMILY,
  fontWeight: 500,
} as const

/** A slice/bar earns an inline % label only once it's visually big enough
 * to hold one legibly — smaller values still surface their % via the
 * legend or the label already printed above/below them. */
export const CHART_MIN_LABEL_PERCENT = 8
