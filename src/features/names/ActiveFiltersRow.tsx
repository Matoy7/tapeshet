import { FilterChip } from "@/components/ui/FilterChip"
import type { NameFiltersValue } from "./NameFiltersBar"
import { EMPTY_NAME_FILTERS } from "./NameFiltersBar"
import { GENDER_LABELS, ORIGIN_OPTIONS, MEANING_OPTIONS, STYLE_OPTIONS, POPULARITY_OPTIONS, MORE_FILTER_LABELS } from "./filterOptions"

type ChipData = { key: string; label: string; onRemove: () => void }

type ActiveFiltersRowProps = {
  value: NameFiltersValue
  onChange: (value: NameFiltersValue) => void
}

/**
 * Deliberately separate from the main filter bar: those pills are "what can
 * I choose", this row is "what did I choose" — collapsing them into one
 * would put the two questions back into the same visual weight the redesign
 * is meant to fix. Renders nothing when no filter is active, rather than an
 * empty "Active filters:" label with nothing under it.
 */
export function ActiveFiltersRow({ value, onChange }: ActiveFiltersRowProps) {
  const chips: ChipData[] = []

  if (value.gender) {
    chips.push({
      key: "gender",
      label: GENDER_LABELS[value.gender],
      onRemove: () => onChange({ ...value, gender: undefined }),
    })
  }

  for (const opt of ORIGIN_OPTIONS) {
    if (value.origins.includes(opt.value)) {
      chips.push({
        key: `origin-${opt.value}`,
        label: opt.label,
        onRemove: () => onChange({ ...value, origins: value.origins.filter((v) => v !== opt.value) }),
      })
    }
  }
  for (const opt of MEANING_OPTIONS) {
    if (value.meanings.includes(opt.value)) {
      chips.push({
        key: `meaning-${opt.value}`,
        label: opt.label,
        onRemove: () => onChange({ ...value, meanings: value.meanings.filter((v) => v !== opt.value) }),
      })
    }
  }
  for (const opt of STYLE_OPTIONS) {
    if (value.styles.includes(opt.value)) {
      chips.push({
        key: `style-${opt.value}`,
        label: opt.label,
        onRemove: () => onChange({ ...value, styles: value.styles.filter((v) => v !== opt.value) }),
      })
    }
  }
  for (const opt of POPULARITY_OPTIONS) {
    if (value.popularities.includes(opt.value)) {
      chips.push({
        key: `popularity-${opt.value}`,
        label: opt.label,
        onRemove: () => onChange({ ...value, popularities: value.popularities.filter((v) => v !== opt.value) }),
      })
    }
  }

  for (const key of ["short", "easyInEnglish", "worksInternationally"] as const) {
    if (value.more[key]) {
      chips.push({
        key: `more-${key}`,
        label: MORE_FILTER_LABELS[key],
        onRemove: () => onChange({ ...value, more: { ...value.more, [key]: false } }),
      })
    }
  }
  if (value.more.initial) {
    chips.push({
      key: "more-initial",
      label: `מתחיל ב-${value.more.initial}`,
      onRemove: () => onChange({ ...value, more: { ...value.more, initial: undefined } }),
    })
  }
  if (value.more.endsWith) {
    chips.push({
      key: "more-endsWith",
      label: `מסתיים ב-${value.more.endsWith}`,
      onRemove: () => onChange({ ...value, more: { ...value.more, endsWith: undefined } }),
    })
  }

  if (chips.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[13px] font-medium text-content-secondary">סינון פעיל:</span>
      {chips.map((chip) => (
        <FilterChip
          key={chip.key}
          label={chip.label}
          removeLabel={`הסרת הסינון ${chip.label}`}
          onRemove={chip.onRemove}
        />
      ))}
      <button
        type="button"
        onClick={() => onChange(EMPTY_NAME_FILTERS)}
        className="min-h-11 px-1 text-body-sm font-medium text-primary underline-offset-4 hover:underline sm:min-h-8"
      >
        ניקוי הכל
      </button>
    </div>
  )
}
