import { Icon as PhosphorIcon } from "@/components/ui/PhosphorIcon"
import { X } from "@phosphor-icons/react"

type FilterChipProps = {
  label: string
  removeLabel: string
  onRemove: () => void
}

/** A chosen value that can be undone: an active filter, a saved item. */
export function FilterChip({ label, removeLabel, onRemove }: FilterChipProps) {
  return (
    <span className="flex h-8 shrink-0 items-center rounded-sm bg-surface-muted pe-3 text-body-sm font-medium text-content-primary">
      {/* The button spans the chip's height; on touch widths its hit area
          reaches 44px without making the chip itself any taller. */}
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className="relative flex size-8 shrink-0 items-center justify-center rounded-sm text-content-secondary transition-colors duration-150 before:absolute before:-inset-1.5 hover:text-content-primary sm:before:hidden"
      >
        <PhosphorIcon icon={X} size={12} color="currentColor" weight="bold" />
      </button>
      <span>{label}</span>
    </span>
  )
}
