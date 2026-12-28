import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { BabyGearScreen } from "@/features/babyGear/BabyGearScreen"
import { HomeScreen } from "@/features/home/HomeScreen"
import { LeavingScreen } from "@/features/leaving/LeavingScreen"
import { PersonalAreaScreen } from "@/features/personalArea/PersonalAreaScreen"
import { ProfessionalsScreen } from "@/features/professionals/ProfessionalsScreen"
import { SAMPLE_NAMES, SAMPLE_PROFESSIONALS } from "@/stories/fixtures"

const meta = { title: "Features/Screens", parameters: { layout: "fullscreen" } } satisfies Meta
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

const noop = () => {}

export const Home: Story = {
  parameters: { viewport: { defaultViewport: "mobile1" } },
  render: () => (
    <HomeScreen
      onNavigateToNames={noop}
      onNavigateToProfessionals={noop}
      onNavigateToGear={noop}
      onNavigateToLeaving={noop}
      onNavigateToPersonal={noop}
    />
  ),
}

export const BabyGear: Story = {
  render: () => {
    const [checked, toggle] = useSet()
    return <BabyGearScreen checked={checked} onToggle={toggle} />
  },
}

export const Leaving: Story = {
  render: () => {
    const [checked, toggle] = useSet()
    return <LeavingScreen checked={checked} onToggle={toggle} />
  },
}

export const PersonalAreaEmpty: Story = {
  render: () => (
    <PersonalAreaScreen
      names={[]}
      nameFavorites={new Map()}
      onToggleNameFavorite={noop}
      gearChecked={new Set()}
      leavingChecked={new Set()}
      onToggleLeaving={noop}
      professionalFavorites={new Set()}
      onToggleProfessionalFavorite={noop}
    />
  ),
}

export const PersonalAreaFilled: Story = {
  render: () => {
    const [nameFavs, setNameFavs] = useState(new Map<string, boolean>(SAMPLE_NAMES.slice(0, 2).map((n) => [n.nameId, true])))
    const [pros, togglePro] = useSet([SAMPLE_PROFESSIONALS[0].id])
    const [leaving, toggleLeaving] = useSet()
    return (
      <PersonalAreaScreen
        names={SAMPLE_NAMES}
        nameFavorites={nameFavs}
        onToggleNameFavorite={(id) => setNameFavs((prev) => new Map(prev).set(id, !prev.get(id)))}
        gearChecked={new Set()}
        leavingChecked={leaving}
        onToggleLeaving={toggleLeaving}
        professionalFavorites={pros}
        onToggleProfessionalFavorite={togglePro}
      />
    )
  },
}

export const Professionals: Story = {
  render: () => {
    const [favs, toggle] = useSet()
    return <ProfessionalsScreen favorites={favs} onToggleFavorite={toggle} />
  },
}
