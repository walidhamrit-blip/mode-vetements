export type Language = "fr" | "en";

export type LocalizedText = {
  fr: string;
  en: string;
};

export function localize(value: LocalizedText | string, language: Language) {
  return typeof value === "string" ? value : value[language];
}

const optionLabels: Record<string, LocalizedText> = {
  "sur-mesure": { fr: "Sur mesure", en: "Made to measure" },
  cognac: { fr: "Cognac", en: "Cognac" },
  bordeaux: { fr: "Bordeaux", en: "Burgundy" },
  noir: { fr: "Noir", en: "Black" },
};

const legacyOptions: Record<string, string> = {
  "Sur mesure": "sur-mesure",
  Cognac: "cognac",
  Bordeaux: "bordeaux",
  Noir: "noir",
};

export function normalizeOption(option: string) {
  return legacyOptions[option] ?? option;
}

export function formatOption(option: string, language: Language) {
  const label = optionLabels[option];
  return label ? localize(label, language) : option;
}

export const categoryLabels: Record<string, LocalizedText> = {
  Tous: { fr: "Tous", en: "All" },
  Favoris: { fr: "Favoris", en: "Favorites" },
  Bracelets: { fr: "Bracelets", en: "Bracelets" },
  Sacs: { fr: "Sacs", en: "Bags" },
  Bagues: { fr: "Bagues", en: "Rings" },
};
