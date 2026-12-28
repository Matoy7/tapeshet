/**
 * Sample data for stories only. Never imported by the product.
 * Shapes come from the real types, so a type change breaks the story build
 * instead of silently drifting.
 */
import type { NameCardData } from "@/features/names/NameCard"
import { PROFESSIONALS } from "@/data/professionals"
import { assets } from "@/lib/assets"

export const SAMPLE_NAMES: NameCardData[] = [
  {
    nameId: "n1",
    text: "נועה",
    gender: "girl",
    origin: "תנ״ך",
    origins: ["biblical", "israeli"],
    meanings: ["joy"],
    styles: ["classic", "soft"],
    meaningHe: "תנועה, נחת",
    meaningConfidence: "verified",
  },
  {
    nameId: "n2",
    text: "יובל",
    gender: "unisex",
    origin: "עברי",
    origins: ["hebrew", "israeli"],
    meanings: ["nature", "freedom"],
    styles: ["modern"],
    meaningHe: "נהר, זרם מים",
    meaningConfidence: "verified",
  },
  {
    nameId: "n3",
    text: "אורי",
    gender: "boy",
    origin: "עברי",
    origins: ["hebrew"],
    meanings: ["light"],
    styles: ["classic", "unique"],
    meaningHe: "האור שלי",
    meaningConfidence: "uncertain",
  },
  {
    nameId: "n4",
    text: "מאיה",
    gender: "girl",
    origin: "בינלאומי",
    origins: ["international"],
    meanings: ["nature"],
    styles: ["modern", "soft"],
    meaningHe: null,
    meaningConfidence: null,
  },
]

export const SAMPLE_PROFESSIONALS = PROFESSIONALS.slice(0, 4)

export const SAMPLE_AVATAR = assets.guestAvatar
export const SAMPLE_USER = { name: "נועה", avatarUrl: assets.guestAvatar }

export const SAMPLE_CHECKLIST_ITEMS = [
  { id: "i1", label: "בגדי גוף ארוכים" },
  { id: "i2", label: "חיתולים בגודל 1" },
  { id: "i3", label: "מגבונים לחים" },
  { id: "i4", label: "שמיכת פליז" },
  { id: "i5", label: "כובע כותנה" },
  { id: "i6", label: "גרביים" },
]
