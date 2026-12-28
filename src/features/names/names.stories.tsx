import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ActiveFiltersRow } from "@/features/names/ActiveFiltersRow"
import { FavoriteButton } from "@/features/names/FavoriteButton"
import { MoreFiltersDropdown, type MoreFilters } from "@/features/names/MoreFiltersDropdown"
import { MultiFilterDropdown } from "@/features/names/MultiFilterDropdown"
import { NameCard } from "@/features/names/NameCard"
import { EMPTY_NAME_FILTERS, NameFiltersBar, type NameFiltersValue } from "@/features/names/NameFiltersBar"
import { NameGrid } from "@/features/names/NameGrid"
import { ORIGIN_OPTIONS } from "@/features/names/filterOptions"
import { SAMPLE_NAMES } from "@/stories/fixtures"

const meta = { title: "Features/Names", parameters: { layout: "padded" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

function useToggleMap(initial: string[] = []) {
  const [map, setMap] = useState<Map<string, boolean>>(new Map(initial.map((id) => [id, true])))
  const toggle = (id: string) => setMap((prev) => new Map(prev).set(id, !prev.get(id)))
  return [map, toggle] as const
}

export const Favorite: Story = {
  render: () => {
    const [on, setOn] = useState(false)
    return (
      <div className="flex items-center gap-4">
        <FavoriteButton favorited={on} onToggle={() => setOn(!on)} />
        <FavoriteButton favorited onToggle={() => {}} />
      </div>
    )
  },
}

export const Card: Story = {
  parameters: { layout: "fullscreen" },
  render: () => {
    const [favs, toggle] = useToggleMap(["n1"])
    return (
      <div className="grid w-[900px] grid-cols-2 gap-4 p-6">
        {SAMPLE_NAMES.map((name) => (
          <NameCard key={name.nameId} name={name} favorited={favs.get(name.nameId) === true} onToggleFavorite={toggle} />
        ))}
      </div>
    )
  },
}

export const CardMobile: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  render: () => {
    const [favs, toggle] = useToggleMap(["n2"])
    return (
      <div className="flex w-[360px] flex-col gap-3">
        {SAMPLE_NAMES.slice(0, 3).map((name) => (
          <NameCard key={name.nameId} name={name} favorited={favs.get(name.nameId) === true} onToggleFavorite={toggle} />
        ))}
      </div>
    )
  },
}

export const CardNestedInsideCard: Story = {
  render: () => (
    <div className="w-[420px] rounded-lg border border-tafsheet-card-border bg-surface p-4">
      <NameCard name={SAMPLE_NAMES[0]} favorited={false} onToggleFavorite={() => {}} nested />
    </div>
  ),
}

export const GridStates: Story = {
  parameters: { layout: "fullscreen" },
  render: () => {
    const [favs, toggle] = useToggleMap()
    return (
      <div className="flex w-[1000px] flex-col gap-10 p-6">
        <NameGrid names={SAMPLE_NAMES} favorites={favs} loading={false} error={null} onToggleFavorite={toggle} />
        <NameGrid names={[]} favorites={favs} loading={false} error={null} onToggleFavorite={toggle} searchQuery="זזזז" />
        <NameGrid names={[]} favorites={favs} loading error={null} onToggleFavorite={toggle} />
      </div>
    )
  },
}

export const FiltersBar: Story = {
  parameters: { layout: "fullscreen" },
  render: () => {
    const [value, setValue] = useState<NameFiltersValue>(EMPTY_NAME_FILTERS)
    return (
      <div className="w-[1000px] p-6">
        <NameFiltersBar value={value} onChange={setValue} />
      </div>
    )
  },
}

export const ActiveFilters: Story = {
  render: () => {
    const [value, setValue] = useState<NameFiltersValue>({
      ...EMPTY_NAME_FILTERS,
      gender: "girl",
      origins: ["hebrew", "biblical"],
      styles: ["classic"],
    })
    return <ActiveFiltersRow value={value} onChange={setValue} />
  },
}

export const MultiSelectMenu: Story = {
  render: () => {
    const [values, setValues] = useState<string[]>(["hebrew"])
    return <MultiFilterDropdown label="מקור" options={ORIGIN_OPTIONS} values={values as never} onChange={setValues as never} />
  },
}

export const MoreFiltersMenu: Story = {
  render: () => {
    const [value, setValue] = useState<MoreFilters>({
      short: false,
      easyInEnglish: false,
      worksInternationally: false,
      initial: undefined,
      endsWith: undefined,
    })
    return <MoreFiltersDropdown value={value} onChange={setValue} />
  },
}
