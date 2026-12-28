import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import type { ProfessionalCategory } from "@/data/professionals"
import { ActiveFiltersRow } from "@/features/professionals/ActiveFiltersRow"
import { CATEGORY_FIELDS } from "@/features/professionals/filterOptions"
import { ProfessionalCard } from "@/features/professionals/ProfessionalCard"
import { ProfessionalCategories } from "@/features/professionals/ProfessionalCategories"
import { ProfessionalFilters } from "@/features/professionals/ProfessionalFilters"
import { ProfessionalMoreFiltersDropdown } from "@/features/professionals/ProfessionalMoreFiltersDropdown"
import { ProfessionalResults } from "@/features/professionals/ProfessionalResults"
import { EMPTY_PROFESSIONAL_FILTERS, type ProfessionalFiltersValue } from "@/features/professionals/useProfessionals"
import { SAMPLE_PROFESSIONALS } from "@/stories/fixtures"

const meta = { title: "Features/Professionals", parameters: { layout: "padded" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

function useSet(initial: string[] = []) {
  const [set, setSet] = useState(new Set(initial))
  const toggle = (id: string) =>
    setSet((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  return [set, toggle] as const
}

export const Categories: Story = {
  render: () => {
    const [value, setValue] = useState<ProfessionalCategory>("mohel")
    return <ProfessionalCategories value={value} onChange={setValue} />
  },
}

export const CardDesktop: Story = {
  parameters: { layout: "fullscreen" },
  render: () => {
    const [favs, toggle] = useSet([SAMPLE_PROFESSIONALS[0].id])
    return (
      <div className="grid w-[960px] grid-cols-2 gap-4 p-6">
        {SAMPLE_PROFESSIONALS.map((p) => (
          <ProfessionalCard key={p.id} professional={p} favorited={favs.has(p.id)} onToggleFavorite={toggle} />
        ))}
      </div>
    )
  },
}

export const CardMobile: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  render: () => {
    const [favs, toggle] = useSet()
    return (
      <div className="flex w-[360px] flex-col gap-3">
        {SAMPLE_PROFESSIONALS.slice(0, 2).map((p) => (
          <ProfessionalCard key={p.id} professional={p} favorited={favs.has(p.id)} onToggleFavorite={toggle} showAvatar />
        ))}
      </div>
    )
  },
}

export const Results: Story = {
  parameters: { layout: "fullscreen" },
  render: () => {
    const [favs, toggle] = useSet()
    return (
      <div className="w-[960px] p-6">
        <ProfessionalResults results={SAMPLE_PROFESSIONALS} favorites={favs} onToggleFavorite={toggle} />
      </div>
    )
  },
}

export const ResultsLoading: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="w-[960px] p-6">
      <ProfessionalResults results={[]} favorites={new Set()} onToggleFavorite={() => {}} loading />
    </div>
  ),
}

export const Filters: Story = {
  parameters: { layout: "fullscreen" },
  render: () => {
    const [value, setValue] = useState<ProfessionalFiltersValue>(EMPTY_PROFESSIONAL_FILTERS)
    return (
      <div className="w-[1000px] p-6">
        <ProfessionalFilters category="mohel" value={value} onChange={setValue} categoryResults={SAMPLE_PROFESSIONALS} />
      </div>
    )
  },
}

export const ActiveFilters: Story = {
  render: () => {
    const [value, setValue] = useState<ProfessionalFiltersValue>({
      ...EMPTY_PROFESSIONAL_FILTERS,
      area: ["tel_aviv"],
      rating: ["rating_45"],
    })
    return <ActiveFiltersRow category="mohel" value={value} onChange={setValue} />
  },
}

export const MoreFiltersMenu: Story = {
  render: () => {
    const [value, setValue] = useState<Record<string, string[]>>({})
    return <ProfessionalMoreFiltersDropdown fields={CATEGORY_FIELDS.mohel} value={value} onChange={setValue} />
  },
}
