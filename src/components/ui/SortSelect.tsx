type SortSelectProps<T extends string> = {
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}

/** The "מיון" control above a result list. */
export function SortSelect<T extends string>({ value, options, onChange }: SortSelectProps<T>) {
  return (
    <label className="flex items-center gap-2 text-body-sm text-[#76676a]">
      מיון:
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className="h-11 rounded-md border border-border-strong bg-surface px-2 text-body-sm font-medium text-[#35252a] sm:h-9"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
