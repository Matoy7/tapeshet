import { useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { cn } from "@/lib/cn"
import { CheckMark } from "@/components/ui/CheckMark"
import { FilterTrigger } from "@/components/ui/FilterTrigger"
import { usePopoverAlign } from "@/lib/usePopoverAlign"
import { Icon as PhosphorIcon } from "@/components/ui/PhosphorIcon"
import { Funnel, Check } from "@phosphor-icons/react"
import type { CategoryFieldDef } from "./filterOptions"

type Draft = Record<string, string[]>

function activeCountOf(draft: Draft): number {
  return Object.values(draft).reduce((sum, values) => sum + values.length, 0)
}

/**
 * Overflow filter dropdown for בעלי מקצוע — same draft + Apply/Clear
 * pattern, same popover-on-desktop/bottom-sheet-on-mobile split, as
 * MoreFiltersDropdown in the name catalogue (see that file's own comment
 * for why a bottom sheet rather than an anchored popover on mobile). The
 * one difference: this one renders any number of labelled checkbox groups
 * (one per overflow field) instead of a fixed set of booleans + letter
 * pickers, since the fields bundled here vary by professional category.
 */
export function ProfessionalMoreFiltersDropdown({
  fields,
  value,
  onChange,
}: {
  fields: CategoryFieldDef[]
  value: Draft
  onChange: (next: Draft) => void
}) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<Draft>(value)
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== "undefined" && !window.matchMedia("(min-width: 640px)").matches,
  )
  const containerRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const align = usePopoverAlign(containerRef, open, 288)
  const activeCount = activeCountOf(value)

  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)")
    const sync = () => setIsCompact(!query.matches)
    sync()
    query.addEventListener("change", sync)
    return () => query.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    if (!open) setDraft(value)
  }, [open, value])

  function commitAndClose() {
    onChange(draft)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") commitAndClose()
    }
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (containerRef.current?.contains(target)) return
      if ((target as HTMLElement).closest?.("[data-filter-dropdown-sheet]")) return
      commitAndClose()
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("mousedown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("mousedown", onPointerDown)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, draft])

  function toggle(fieldId: string, optionValue: string) {
    setDraft((prev) => {
      const current = prev[fieldId] ?? []
      const next = current.includes(optionValue) ? current.filter((v) => v !== optionValue) : [...current, optionValue]
      return { ...prev, [fieldId]: next }
    })
  }

  if (fields.length === 0) return null

  const body = (
    <div className={cn("flex flex-col gap-4", isCompact ? "max-h-[60vh] overflow-y-auto px-4" : "max-h-96 overflow-y-auto p-3")}>
      {fields.map((field) => (
        <div key={field.id}>
          <p className="px-1 pb-1.5 text-caption font-semibold text-content-secondary">{field.label}</p>
          <div className="flex flex-col gap-0.5">
            {field.options.map((opt) => {
              const checked = (draft[field.id] ?? []).includes(opt.value)
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={checked}
                  onClick={() => toggle(field.id, opt.value)}
                  className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-start text-body-sm transition-colors duration-150 hover:bg-tafsheet-cream"
                >
                  <CheckMark checked={checked} />
                  <span className={checked ? "font-medium text-content-primary" : "text-content-secondary"}>{opt.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )

  const footer = (
    <div className="flex items-center justify-between gap-2 border-t border-border-subtle px-3 py-2.5">
      <button
        type="button"
        onClick={() => setDraft({})}
        className="h-11 rounded-md px-2 text-body-sm font-medium text-content-secondary transition-colors duration-150 hover:text-content-primary sm:h-8"
      >
        ניקוי
      </button>
      <button
        type="button"
        onClick={commitAndClose}
        className="h-11 rounded-md bg-primary px-4 text-body-sm font-medium text-content-inverse transition-colors duration-150 hover:bg-primary-hover sm:h-8 sm:px-3"
      >
        החלה
      </button>
    </div>
  )

  return (
    <div ref={containerRef} className="relative shrink-0">
      <FilterTrigger
        count={activeCount}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((v) => !v)}
        iconStart={<PhosphorIcon icon={Funnel} size={16} color="#76676a" />}
      >
        עוד פילטרים
      </FilterTrigger>

      {open && !isCompact ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="עוד פילטרים"
          className={cn(
            align,
            "absolute top-full z-20 mt-2 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-border-subtle",
            "bg-surface shadow-overlay animate-notifications-in",
          )}
        >
          {body}
          {footer}
        </div>
      ) : null}

      {open && isCompact
        ? createPortal(
            <div data-filter-dropdown-sheet>
              <div onClick={commitAndClose} className="fixed inset-0 z-40 bg-content-primary/35" aria-hidden />
              <div
                id={panelId}
                role="dialog"
                aria-label="עוד פילטרים"
                dir="rtl"
                className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col rounded-t-lg border border-border-subtle bg-surface pb-6 shadow-overlay"
              >
                <span aria-hidden className="mx-auto mb-2 mt-3 block h-1 w-10 shrink-0 rounded-full bg-border-strong/50" />
                <p className="px-4 pb-2 text-body font-semibold text-content-primary">עוד פילטרים</p>
                {body}
                {footer}
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
