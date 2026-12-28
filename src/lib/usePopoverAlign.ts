import { useLayoutEffect, useState, type RefObject } from "react"

/** Clearance kept between a popover and the viewport edge. */
const EDGE_GAP = 16

/**
 * Which edge of its trigger an anchored popover lines up with.
 *
 * The page is RTL, so a popover opens from the trigger's inline start (its
 * right edge) and grows left, into the content area. Growing the other way
 * would put it under the fixed sidebar for any trigger near the start of a
 * row. Only when there isn't room on the left (a trigger that wrapped to the
 * far end of a narrow row) does it line up with the inline end instead.
 */
export function usePopoverAlign(
  triggerRef: RefObject<HTMLElement | null>,
  open: boolean,
  popoverWidth: number,
): "start-0" | "end-0" {
  const [align, setAlign] = useState<"start-0" | "end-0">("start-0")

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return
    const { right } = triggerRef.current.getBoundingClientRect()
    setAlign(right - popoverWidth < EDGE_GAP ? "end-0" : "start-0")
  }, [open, popoverWidth, triggerRef])

  return align
}
