import type { Origin, Meaning, Style } from "@/data/names"

const ORIGIN_LABELS: Record<Origin, string> = {
  biblical: "מקראי",
  hebrew: "עברי",
  israeli: "ישראלי",
  international: "בינלאומי",
  arabic: "ערבי",
  european: "אירופאי",
  greek: "יווני",
}

const MEANING_LABELS: Record<Meaning, string> = {
  love: "אהבה",
  nature: "טבע",
  light: "אור",
  strength: "עוצמה",
  joy: "שמחה",
  freedom: "חופש",
}

const STYLE_LABELS: Record<Style, string> = {
  classic: "קלאסי",
  modern: "מודרני",
  unique: "ייחודי",
  soft: "רך",
  traditional: "מסורתי",
  vintage: "וינטג'",
}

export type CardTag = { label: string; key: string }

export function originTag(value: Origin): CardTag {
  return { key: `origin-${value}`, label: ORIGIN_LABELS[value] }
}
export function meaningTag(value: Meaning): CardTag {
  return { key: `meaning-${value}`, label: MEANING_LABELS[value] }
}
export function styleTag(value: Style): CardTag {
  return { key: `style-${value}`, label: STYLE_LABELS[value] }
}
