"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { messages, type MessageKey } from "@/lib/i18n";
import type { Language } from "@/lib/localization";

export type Theme = "light" | "dark";

type PreferencesValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: MessageKey, variables?: Record<string, string | number>) => string;
};

const PreferencesContext = createContext<PreferencesValue | null>(null);

export function SitePreferencesProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr");
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem("olfa-language");
      const savedTheme = localStorage.getItem("olfa-theme");
      if (savedLanguage === "fr" || savedLanguage === "en") setLanguage(savedLanguage);
      if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    } catch {
      // Preferences remain usable when browser storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    document.title = language === "fr"
      ? "Olfa Création — Maroquinerie artisanale"
      : "Olfa Création — Handmade leather goods";
    const description = language === "fr"
      ? "Maroquinerie artisanale en Suisse. Découvrez des bracelets, sacs et accessoires en cuir façonnés à la main."
      : "Handmade leather goods in Switzerland. Discover handcrafted leather bracelets, bags and accessories.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    try {
      localStorage.setItem("olfa-language", language);
    } catch {
      // Ignore storage restrictions.
    }
  }, [language, ready]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("olfa-theme", theme);
    } catch {
      // Ignore storage restrictions.
    }
  }, [theme, ready]);

  const t = useCallback((key: MessageKey, variables?: Record<string, string | number>) => {
    let text: string = messages[language][key];
    if (variables) {
      for (const [name, value] of Object.entries(variables)) {
        text = text.split(`{${name}}`).join(String(value));
      }
    }
    return text;
  }, [language]);

  const value = useMemo<PreferencesValue>(() => ({
    language,
    setLanguage,
    theme,
    toggleTheme: () => setTheme((current) => current === "light" ? "dark" : "light"),
    t,
  }), [language, theme, t]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("usePreferences must be used inside SitePreferencesProvider");
  return context;
}
