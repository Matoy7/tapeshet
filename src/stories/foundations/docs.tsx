import { useEffect, useState, type ReactNode } from "react"

/** Resolved value of a CSS custom property as the browser actually uses it. */
export function useCssVar(name: string): string {
  const [value, setValue] = useState("")
  useEffect(() => {
    setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim())
  }, [name])
  return value
}

export function Page({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[960px] flex-col gap-8 p-2 sm:p-6">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-page-title font-bold text-primary">{title}</h1>
        {intro ? <p className="max-w-[68ch] text-body text-content-secondary">{intro}</p> : null}
      </header>
      {children}
    </div>
  )
}

export function Group({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="text-section-title font-semibold text-content-primary">{title}</h2>
        {note ? <p className="text-body-sm text-content-secondary">{note}</p> : null}
      </div>
      {children}
    </section>
  )
}

/** The token name, as a developer would type it. */
export function Code({ children }: { children: ReactNode }) {
  return (
    <code dir="ltr" className="rounded-xs bg-surface-muted px-1.5 py-0.5 font-mono text-caption text-content-primary">
      {children}
    </code>
  )
}
