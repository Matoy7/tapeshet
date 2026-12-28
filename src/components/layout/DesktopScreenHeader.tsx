import type { ReactNode } from "react"

/**
 * Compact desktop page header shared by the checklist screens (Hospital
 * Bag, Baby Gear, Leaving) and the Personal Area dashboard. The mobile hero
 * (big centered illustration, title, subtitle — see each screen's own
 * markup) stays exactly as-is and mobile-only; this is the desktop-only
 * equivalent the brief asks for: a clear page header that doesn't spend
 * much vertical space, with the visual kept small and secondary to the
 * actual content.
 */
type DesktopScreenHeaderProps = {
  /** Either a real illustration (the checklist screens' own convention)... */
  image?: string
  /** ...or an icon rendered inside the same icon-circle treatment the
   * checklist category cards use (`rgba(255,217,222,0.4)` fill) — for
   * screens with no dedicated illustration of their own, like Personal
   * Area. Exactly one of `image`/`icon` is expected. */
  icon?: ReactNode
  title: string
  subtitle: string
  /** "X מתוך Y הושלמו" — omit for a screen with no single overall count. */
  progressLabel?: string
  /** A single compact action (e.g. Personal Area's WhatsApp share button) —
   * renders on the opposite side of the row from the title/icon, same slot
   * as `progressLabel`. At most one of the two is expected per screen; if
   * both were ever passed, they'd sit side by side rather than one winning,
   * so callers should only use the one that applies to them. */
  action?: ReactNode
}

export function DesktopScreenHeader({ image, icon, title, subtitle, progressLabel, action }: DesktopScreenHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
      <div className="flex min-w-0 items-center gap-4">
        {image ? (
          <img src={image} alt="" aria-hidden className="h-14 w-14 shrink-0 object-contain" />
        ) : icon ? (
          <span
            aria-hidden
            className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[rgba(255,217,222,0.4)]"
          >
            {icon}
          </span>
        ) : null}
        <div className="min-w-0">
          <h1 className="text-[26px] font-semibold leading-[32px] text-primary">{title}</h1>
          <p className="mt-0.5 text-[15px] leading-5 text-content-secondary">{subtitle}</p>
        </div>
      </div>
      {progressLabel || action ? (
        <div className="flex shrink-0 items-center gap-3">
          {progressLabel ? <p className="text-[15px] font-medium text-content-secondary">{progressLabel}</p> : null}
          {action}
        </div>
      ) : null}
    </div>
  )
}
