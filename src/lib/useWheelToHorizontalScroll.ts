import { useCallback, useRef } from "react"

/**
 * Lets an ordinary (vertical) mouse wheel scroll a horizontal scroller, one
 * "page step" per notch — the scroller's own `step(el)` (e.g. one card +
 * gap) — with smooth scrolling, so it plays well with scroll-snap. Trackpad
 * sideways swipes and touch are left to the browser. Works in RTL (where
 * scrollLeft runs from 0 to negative). When the scroller is already at the
 * end the wheel is not captured, so the page itself keeps scrolling.
 */
export function useWheelToHorizontalScroll<T extends HTMLElement>(step: (el: T) => number) {
  const stepRef = useRef(step)
  stepRef.current = step
  const cleanupRef = useRef<(() => void) | null>(null)

  // A callback ref, so the listener attaches whenever the scroller mounts —
  // including one that only appears later (e.g. after the first item is
  // saved) — and detaches when it unmounts.
  return useCallback((el: T | null) => {
    cleanupRef.current?.()
    cleanupRef.current = null
    if (!el) return
    let lockedUntil = 0
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return // horizontal gesture: native
      const max = el.scrollWidth - el.clientWidth
      if (max <= 1) return
      const pos = Math.abs(el.scrollLeft)
      const forward = e.deltaY > 0
      if ((forward && pos >= max - 1) || (!forward && pos <= 1)) return // at an end: let the page scroll
      e.preventDefault()
      const now = performance.now()
      if (now < lockedUntil) return // one step per notch while the smooth scroll runs
      lockedUntil = now + 320
      const dir = getComputedStyle(el).direction === "rtl" ? -1 : 1
      el.scrollBy({ left: dir * (forward ? 1 : -1) * stepRef.current(el), behavior: "smooth" })
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    cleanupRef.current = () => el.removeEventListener("wheel", onWheel)
  }, [])
}
