import { FavoriteButton } from "./FavoriteButton"
import { originTag, meaningTag, styleTag, type CardTag } from "./tagColors"
import { cn } from "@/lib/cn"
import { Icon as PhosphorIcon } from "@/components/ui/PhosphorIcon"
import { Heart } from "@phosphor-icons/react"
import type { Origin, Meaning, Style } from "@/data/names"

export type NameCardData = {
  nameId: string
  text: string
  gender: "boy" | "girl" | "unisex" | null
  origin: string | null
  origins: Origin[]
  meanings: Meaning[]
  styles: Style[]
  meaningHe: string | null
  meaningConfidence: "verified" | "uncertain" | null
}

const GENDER_LABEL: Record<"boy" | "girl" | "unisex", string> = {
  boy: "לבן",
  girl: "לבת",
  unisex: "יוניסקס",
}

// Desktop-only badge — recolored to the same warm-neutral family the mobile
// tags use (see TagMobile below) instead of the old per-gender blue/pink
// pastel tints, which were off the Tafsheet palette (blue especially) and
// made the desktop card read as a different product from mobile.
function GenderPill({ gender }: { gender: "boy" | "girl" | "unisex" }) {
  return (
    <span data-tag className="inline-flex h-6 shrink-0 items-center rounded-sm bg-[#f3ede8] px-2 text-caption font-medium text-[#76676a]">
      {GENDER_LABEL[gender]}
    </span>
  )
}

/**
 * Desktop tag — same warm-neutral fill/text as the mobile tag (TagMobile
 * below), not the old per-value rainbow swatch from tagColors.ts. Filters
 * and name cards now share one color language across breakpoints, per the
 * Tafsheet visual language: no rainbow tag system anywhere.
 */
function TagDesktop({ tag }: { tag: CardTag }) {
  return (
    <span data-tag className="inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-sm bg-[#f3ede8] px-2 text-caption font-medium text-[#76676a]">
      {tag.label}
    </span>
  )
}

/**
 * Mobile tag — one shared warm-neutral treatment for every tag regardless
 * of origin/meaning/style, per the approved Tafsheet visual language: no
 * rainbow tag system, everything stays inside the cream/burgundy/pink
 * family. `tag.swatch` (the desktop rainbow color) is deliberately unused
 * here — mobile tags are visually uniform on purpose.
 */
function TagMobile({ tag }: { tag: CardTag }) {
  return (
    <span data-tag className="inline-flex h-7 shrink-0 items-center whitespace-nowrap rounded-sm bg-[#f3ede8] px-2.5 text-[13px] font-medium text-[#76676a]">
      {tag.label}
    </span>
  )
}

type NameCardProps = {
  name: NameCardData
  favorited: boolean
  onToggleFavorite: (nameId: string) => void
  /** Hover feedback on/off (card border + heart). On by default. */
  hoverEffect?: boolean
  /** Inside another card: a tint instead of a second bordered card. */
  nested?: boolean
}

/**
 * Deliberately minimal: no illustration, no decorative iconography anywhere
 * near the name — the name and its meaning are the entire visual point of
 * the card. Tags come straight from the name's real origin/meaning/style
 * flags — one of each, at most, so a card never turns into a wall of pills.
 *
 * Mobile and desktop render as two separate blocks (one `sm:hidden`, one
 * `hidden sm:block`) sharing the same `tags`/`favorited`/`onToggleFavorite`
 * — not two independent controls, one shared state rendered twice. This is
 * deliberate, not a shortcut: the Tafsheet mobile reference's card anatomy
 * is a single row (name+meaning+tags stacked in one text column, a heart
 * pinned beside it, no divider) which is a genuinely different DOM shape
 * from the existing desktop card (header row, then meaning, then a
 * divider, then a footer row) — coercing one shared markup tree into both
 * with pure responsive classes would mean fighting Tailwind's utilities
 * rather than reproducing either layout faithfully. Desktop's block below
 * is untouched, byte-for-byte, from before this mobile pass.
 */
export function NameCard({ name, favorited, onToggleFavorite, hoverEffect = true, nested = false }: NameCardProps) {
  const tags: CardTag[] = [
    ...name.origins.slice(0, 1).map(originTag),
    ...name.meanings.slice(0, 1).map(meaningTag),
    ...name.styles.slice(0, 1).map(styleTag),
  ].slice(0, 3)

  return (
    <>
      {/* ------------------------------------------------------------------
          Mobile — Tafsheet visual language: white card, cream page behind
          it, burgundy type, warm-neutral tags, heart pinned beside the
          text column (not in a header/footer split).
      ------------------------------------------------------------------ */}
      <article
        className={cn(
          "flex w-full items-start justify-between gap-4 sm:hidden",
          nested ? "rounded-md bg-bg [&_[data-tag]]:bg-white p-4" : "rounded-lg border border-[#d9cbc2] bg-white p-5",
        )}
      >
        <div className="flex min-w-0 flex-1 flex-col items-start text-start">
          <p className="mb-1 w-full text-start font-sans text-[20px] font-semibold leading-7 text-[#861b3b]">
            <bdi>{name.text}</bdi>
          </p>

          {name.meaningHe ? (
            <p className="mb-3 font-sans text-[15px] leading-5 text-[#35252a]">
              {name.meaningHe}
              {name.meaningConfidence === "uncertain" ? (
                <span className="ms-1 text-[#76676a]" title="מקור המשמעות אינו ודאי">
                  (לא ודאי)
                </span>
              ) : null}
            </p>
          ) : null}

          {tags.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <TagMobile key={tag.key} tag={tag} />
              ))}
            </div>
          ) : null}
        </div>

        <button
          type="button"
          aria-pressed={favorited}
          aria-label={favorited ? "הסירו מהשמות השמורים" : "שמרו את השם הזה"}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            onToggleFavorite(name.nameId)
          }}
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
            favorited ? "bg-[#fce8ed]" : "bg-[#f8f3ee]",
          )}
        >
          <PhosphorIcon icon={Heart} size={16} color="#861b3b" weight={favorited ? "fill" : "regular"} />
        </button>
      </article>

      {/* ------------------------------------------------------------------
          Desktop — unchanged from before the mobile pass.
      ------------------------------------------------------------------ */}
      <article
        className={cn(
          "hidden h-full min-h-[196px] w-full flex-col justify-between sm:flex",
          nested ? "rounded-md bg-bg [&_[data-tag]]:bg-white p-4" : "rounded-lg border border-[#d9cbc2] bg-surface p-5",
          hoverEffect && "transition-colors duration-150 hover:border-[#861b3b]/40",
        )}
      >
        <div>
          {/* The name keeps its full width (up to the card's) and the gender
              pill wraps under it when both don't fit on one line — instead
              of the name being cut off to make room for the pill. Only a
              name wider than the whole card still ends in an ellipsis. */}
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
            <p
              className="min-w-fit flex-1 overflow-hidden text-ellipsis whitespace-nowrap font-display text-quote font-bold leading-snug text-primary"
            >
              <bdi>{name.text}</bdi>
            </p>
            {name.gender ? <GenderPill gender={name.gender} /> : null}
          </div>

          {name.meaningHe ? (
            <p className="mt-2 line-clamp-2 text-body-sm leading-relaxed text-content-muted">
              {name.meaningHe}
              {name.meaningConfidence === "uncertain" ? (
                <span className="ms-1" title="מקור המשמעות אינו ודאי">
                  (לא ודאי)
                </span>
              ) : null}
            </p>
          ) : null}
        </div>

        <div>
          <div className="mb-4 h-px bg-border-subtle" aria-hidden />
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 flex-wrap items-center justify-start gap-1.5">
              {tags.map((tag) => (
                <TagDesktop key={tag.key} tag={tag} />
              ))}
            </div>
            <FavoriteButton favorited={favorited} onToggle={() => onToggleFavorite(name.nameId)} hoverEffect={hoverEffect} />
          </div>
        </div>
      </article>
    </>
  )
}
