import type { PlaceCategory } from "@/types";

import type { TKey } from "@/i18n";

export const CATEGORY_META: Record<
  PlaceCategory,
  { labelKey: TKey; color: string; short: string }
> = {
  hospital: { labelKey: "cat.hospital", color: "#dc2626", short: "Б" },
  surgery: { labelKey: "cat.surgery", color: "#7c3aed", short: "Х" },
  dentistry: { labelKey: "cat.dentistry", color: "#0891b2", short: "С" },
  pharmacy: { labelKey: "cat.pharmacy", color: "#059669", short: "А" },
  trauma: { labelKey: "cat.trauma", color: "#d97706", short: "Т" },
  clinic: { labelKey: "cat.clinic", color: "#2563eb", short: "П" },
};

export const CATEGORY_ORDER: PlaceCategory[] = [
  "hospital", "surgery", "dentistry", "pharmacy", "trauma", "clinic",
];
