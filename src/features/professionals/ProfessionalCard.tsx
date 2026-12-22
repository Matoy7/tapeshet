import { useState } from "react"
import { Icon as PhosphorIcon } from "@/components/ui/PhosphorIcon"
import { Star, MapPin, Phone, Heart } from "@phosphor-icons/react"
import { useGeneratedAvatar } from "@/lib/avatar"
import { cn } from "@/lib/cn"
import type { Professional } from "@/data/professionals"

function Tag({ label, size = "sm" }: { label: string; size?: "sm" | "md" }) {
  return (
    <span
      data-tag
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-sm bg-[#f3ede8] font-medium text-[#76676a]",
        size === "md" ? "h-7 px-2.5 text-[13px]" : "h-6 px-2 text-caption",
      )}
    >
      {label}
    </span>
  )
}

function RatingRow({ rating, reviewCount }: { rating: number | null; reviewCount: number }) {
  if (rating === null) {
    return <p className="text-[13px] text-[#76676a]">אין עדיין דירוגים</p>
  }
  return (
    <p className="flex items-center gap-1 text-[13px] font-medium text-[#35252a]">
      <PhosphorIcon icon={Star} size={16} color="#861b3b" weight="fill" />
      <span>{rating.toFixed(1)}</span>
      <span className="text-[#76676a]">· {reviewCount} דירוגים</span>
    </p>
  )
}

/**
 * Phone stays hidden until the person actively asks for it — a small guard
 * against a directory being scraped for numbers wholesale, and it matches
 * the brief's CTA copy exactly ("הצגת מספר", never "לצפייה בפרופיל" or
 * "למידע נוסף"). Once revealed, the same control becomes the number itself
 * as a tel: link, so there's still exactly one action, not two.
 */
export function ShowPhoneButton({
  phone,
  className,
  hoverEffect = true,
  alwaysRevealed = false,
}: {
  phone: string
  className?: string
  /** Hover feedback on/off — Personal Area turns it off. */
  hoverEffect?: boolean
  /** Skip the "הצגת מספר" step and show the number straight away — used by
   * אזור אישי, where the professional is one the person already saved. */
  alwaysRevealed?: boolean
}) {
  const [revealed, setRevealed] = useState(false)

  if (revealed || alwaysRevealed) {
    return (
      <a
        href={`tel:${phone}`}
        dir="ltr"
        className={cn(
          "flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#fce8ed] text-body font-medium text-[#861b3b] sm:h-10",
          hoverEffect && "transition-colors duration-150 hover:bg-[#fff0f2]",
          className,
        )}
      >
        {phone}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setRevealed(true)}
      className={cn(
        "flex h-11 w-full items-center justify-center gap-1.5 rounded-md bg-[#fce8ed] text-body font-medium text-[#861b3b] sm:h-10",
        hoverEffect && "transition-colors duration-150 hover:bg-[#fff0f2]",
        className,
      )}
    >
      <PhosphorIcon icon={Phone} size={16} color="#861b3b" weight="fill" />
      הצגת מספר
    </button>
  )
}

type ProfessionalCardProps = {
  professional: Professional
  favorited: boolean
  onToggleFavorite: (id: string) => void
  /** Show the phone number directly instead of behind "הצגת מספר". */
  alwaysShowPhone?: boolean
  /** Hover feedback on/off (card border + phone button). On by default. */
  hoverEffect?: boolean
  /** Desktop card only: show the round profile photo beside the name, as
   * the mobile card always does. Off by default (the בעלי מקצוע screen's
   * desktop grid has no photo); אזור אישי turns it on. */
  showAvatar?: boolean
  /** Inside another card: a tint instead of a second bordered card. */
  nested?: boolean
}

/**
 * Mobile and desktop render as two separate blocks (sm:hidden / hidden
 * sm:flex) sharing the same data — the same deliberate split NameCard uses,
 * since the mobile reference (round avatar photo beside the name, one
 * stacked column) and the desktop reference (no avatar, a header row with
 * a badge-style title) are genuinely different card anatomies, not the same
 * markup in different widths.
 */
export function ProfessionalCard({
  professional: p,
  favorited,
  onToggleFavorite,
  alwaysShowPhone = false,
  hoverEffect = true,
  showAvatar = false,
  nested = false,
}: ProfessionalCardProps) {
  const avatar = useGeneratedAvatar(p.id)

  return (
    <>
      {/* ---------------------------------------------------------------- Mobile */}
      <article
        className={cn(
          "flex w-full flex-col gap-3 p-4 sm:hidden",
          nested ? "rounded-md bg-bg [&_[data-tag]]:bg-white" : "rounded-lg border border-[#d9cbc2] bg-white",
        )}
      >
        <div className="flex items-start gap-3">
          {avatar ? (
            <img src={avatar} alt="" aria-hidden className="size-14 shrink-0 rounded-full bg-[#f8f3ee] object-cover" />
          ) : (
            <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#f8f3ee]" />
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate text-[17px] font-semibold leading-6 text-[#861b3b]">{p.name}</p>
            <p className="truncate text-[13px] leading-[18px] text-[#76676a]">{p.title}</p>
          </div>

          <button
            type="button"
            aria-pressed={favorited}
            aria-label={favorited ? "הסירו מהמועדפים" : "הוסיפו למועדפים"}
            onClick={() => onToggleFavorite(p.id)}
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
              favorited ? "bg-[#fce8ed]" : "bg-[#f8f3ee]",
            )}
          >
            <PhosphorIcon icon={Heart} size={16} color="#861b3b" weight={favorited ? "fill" : "regular"} />
          </button>
        </div>

        <RatingRow rating={p.rating} reviewCount={p.reviewCount} />

        <p className="flex items-center gap-1 text-[13px] text-[#76676a]">
          <PhosphorIcon icon={MapPin} size={16} color="#76676a" />
          {p.areaLabel}
        </p>

        {p.displayTags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            {p.displayTags.slice(0, 2).map((tag) => (
              <Tag key={tag} label={tag} size="md" />
            ))}
          </div>
        ) : null}

        <ShowPhoneButton phone={p.phone} alwaysRevealed={alwaysShowPhone} hoverEffect={hoverEffect} />
      </article>

      {/* --------------------------------------------------------------- Desktop */}
      <article
        className={cn(
          "hidden h-full w-full flex-col justify-between gap-4 sm:flex",
          nested ? "rounded-md bg-bg [&_[data-tag]]:bg-white p-4" : "rounded-lg border border-[#d9cbc2] bg-surface p-5",
          hoverEffect && "transition-colors duration-150 hover:border-[#861b3b]/40",
        )}
      >
        <div className="flex flex-col gap-3">
          {showAvatar ? (
            /* Profile layout (אזור אישי): round photo beside the name, with
               role, area and rating stacked next to it; heart on the far side. */
            <div className="flex items-start gap-4">
              {avatar ? (
                <img src={avatar} alt="" aria-hidden className="size-16 shrink-0 rounded-full bg-[#f8f3ee] object-cover" />
              ) : (
                <span aria-hidden className="size-16 shrink-0 rounded-full bg-[#f8f3ee]" />
              )}
              <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
                <div>
                  <p className="truncate font-display text-card-title font-bold text-primary">{p.name}</p>
                  <p className="mt-0.5 truncate text-body-sm text-content-muted">{p.title}</p>
                </div>
                <p className="flex items-center gap-1 text-body-sm text-content-secondary">
                  <PhosphorIcon icon={MapPin} size={16} color="#76676a" />
                  {p.areaLabel}
                </p>
                <RatingRow rating={p.rating} reviewCount={p.reviewCount} />
              </div>
              <button
                type="button"
                aria-pressed={favorited}
                aria-label={favorited ? "הסירו מהמועדפים" : "הוסיפו למועדפים"}
                onClick={() => onToggleFavorite(p.id)}
                className="-m-2 flex size-9 shrink-0 items-center justify-center rounded-md transition-colors duration-150 hover:bg-[#fff0f2]"
              >
                <PhosphorIcon icon={Heart} size={18} color="#861b3b" weight={favorited ? "fill" : "regular"} />
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-card-title font-bold text-primary">{p.name}</p>
                  <p className="mt-0.5 truncate text-body-sm text-content-muted">{p.title}</p>
                </div>
                <button
                  type="button"
                  aria-pressed={favorited}
                  aria-label={favorited ? "הסירו מהמועדפים" : "הוסיפו למועדפים"}
                  onClick={() => onToggleFavorite(p.id)}
                  className="-m-2 flex size-9 shrink-0 items-center justify-center rounded-md transition-colors duration-150 hover:bg-[#fff0f2]"
                >
                  <PhosphorIcon icon={Heart} size={18} color="#861b3b" weight={favorited ? "fill" : "regular"} />
                </button>
              </div>

              <p className="flex items-center gap-1 text-body-sm text-content-secondary">
                <PhosphorIcon icon={MapPin} size={16} color="#76676a" />
                {p.areaLabel}
              </p>

              <RatingRow rating={p.rating} reviewCount={p.reviewCount} />
            </>
          )}

          {p.displayTags.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {p.displayTags.slice(0, 2).map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>
          ) : null}
        </div>

        <ShowPhoneButton phone={p.phone} alwaysRevealed={alwaysShowPhone} hoverEffect={hoverEffect} />
      </article>
    </>
  )
}
