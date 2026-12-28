import type { ButtonHTMLAttributes, ReactNode } from "react"
import { cn } from "@/lib/cn"

type FilterTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** How many values are chosen; 0 means the filter is off. */
  count: number
  iconStart?: ReactNode
  iconEnd?: ReactNode
}

/**
 * The button that opens a filter menu, identical on every screen. Quiet by
 * default; the accent appears only once a filter is actually on.
 */
export function FilterTrigger({ count, iconStart, iconEnd, children, ...rest }: FilterTriggerProps) {
  return (
    <button
      type="button"
      className={cn(
        "flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border bg-surface px-3 sm:h-9",
        "text-body-sm font-medium transition-colors duration-150 hover:bg-tafsheet-pink-light",
        count > 0 ? "border-primary text-primary" : "border-border-strong text-content-primary",
      )}
      {...rest}
    >
      {iconStart}
      <span>{children}</span>
      {count > 0 ? (
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-caption font-medium leading-none text-content-inverse">
          {count}
        </span>
      ) : null}
      {iconEnd}
    </button>
  )
}
