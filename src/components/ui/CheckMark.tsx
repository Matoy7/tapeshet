import { cn } from "@/lib/cn"
import { Icon as PhosphorIcon } from "@/components/ui/PhosphorIcon"
import { Check } from "@phosphor-icons/react"

/**
 * The one checkbox glyph: checklist rows and every filter menu. A square
 * with a tight radius, so "tick as many as you like" never reads as a radio
 * button. Purely visual — the surrounding button carries the state.
 */
export function CheckMark({ checked, size = "sm" }: { checked: boolean; size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xs border transition-colors duration-150",
        size === "md" ? "size-5" : "size-4",
        checked ? "border-primary bg-primary" : "border-tafsheet-control-border bg-surface",
      )}
    >
      {checked ? <PhosphorIcon icon={Check} size={12} color="#ffffff" weight="bold" /> : null}
    </span>
  )
}
