import { cn } from "@/lib/cn"
import { CATEGORY_TABS } from "./filterOptions"
import type { ProfessionalCategory } from "@/data/professionals"

type ProfessionalCategoriesProps = {
  value: ProfessionalCategory
  onChange: (value: ProfessionalCategory) => void
}

/**
 * Category selector — same segmented-pill convention as the name catalogue's
 * "who it's for" control (NameFiltersBar's GENDER_TABS): individual white
 * pills, the active one filled solid pink/burgundy, never a shared track.
 * Horizontally scrollable with no visible scrollbar on narrow viewports
 * rather than wrapping, so it always reads as one row of tabs.
 */
export function ProfessionalCategories({ value, onChange }: ProfessionalCategoriesProps) {
  return (
    <div
      role="tablist"
      aria-label="קטגוריית בעל מקצוע"
      className="scrollbar-none flex items-center gap-2 overflow-x-auto"
    >
      {CATEGORY_TABS.map((tab) => {
        const active = tab.value === value
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={cn(
              "flex h-11 shrink-0 items-center rounded-md border px-4 text-body-sm font-medium transition-colors duration-150 sm:h-9",
              active
                ? "border-tafsheet-pink bg-tafsheet-pink text-primary"
                : "border-border-strong bg-surface text-content-primary hover:text-primary",
            )}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
