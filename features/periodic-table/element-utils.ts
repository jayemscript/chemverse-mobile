// features/periodic-table/element-utils.ts
export const CATEGORY_LABELS: Record<string, string> = {
  "diatomic nonmetal": "Nonmetal",
  "noble gas": "Noble Gas",
  "alkali metal": "Alkali Metal",
  "alkaline earth metal": "Alkaline Earth",
  metalloid: "Metalloid",
  "polyatomic nonmetal": "Nonmetal",
  "post-transition metal": "Post-transition",
  "transition metal": "Transition Metal",
  lanthanide: "Lanthanide",
  actinide: "Actinide",
  unknown: "Unknown",
};

export interface CategoryStyle {
  bg: string;
  text: string;
  border: string;
}

export function getCategoryStyle(category: string): CategoryStyle {
  const map: Record<string, CategoryStyle> = {
    "diatomic nonmetal": { bg: "#d1fae5", text: "#065f46", border: "#6ee7b7" },
    "noble gas": { bg: "#ede9fe", text: "#4c1d95", border: "#c4b5fd" },
    "alkali metal": { bg: "#fee2e2", text: "#7f1d1d", border: "#fca5a5" },
    "alkaline earth metal": {
      bg: "#ffedd5",
      text: "#7c2d12",
      border: "#fdba74",
    },
    metalloid: { bg: "#fef9c3", text: "#713f12", border: "#fde047" },
    "polyatomic nonmetal": {
      bg: "#d1fae5",
      text: "#065f46",
      border: "#6ee7b7",
    },
    "post-transition metal": {
      bg: "#e0f2fe",
      text: "#0c4a6e",
      border: "#7dd3fc",
    },
    "transition metal": { bg: "#fce7f3", text: "#831843", border: "#f9a8d4" },
    lanthanide: { bg: "#f3e8ff", text: "#581c87", border: "#d8b4fe" },
    actinide: { bg: "#fdf4ff", text: "#701a75", border: "#e879f9" },
    unknown: { bg: "#f1f5f9", text: "#475569", border: "#cbd5e1" },
  };
  return map[category] ?? map["unknown"];
}
