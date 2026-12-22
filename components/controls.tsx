"use client";

import { Moon, Sun } from "lucide-react";
import { usePreferences } from "./site-preferences";

export function LanguageSelector({ className = "" }: { className?: string }) {
  const { language, setLanguage, t } = usePreferences();

  return (
    <div className={`language-selector ${className}`} role="group" aria-label={t("languageLabel")}>
      {(["fr", "en"] as const).map((item) => (
        <button
          key={item}
          className={language === item ? "active" : ""}
          onClick={() => setLanguage(item)}
          aria-pressed={language === item}
          aria-label={item === "fr" ? "Français" : "English"}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function ThemeToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { theme, toggleTheme, t } = usePreferences();
  const label = theme === "light" ? t("themeToDark") : t("themeToLight");

  return (
    <button
      className={`theme-toggle ${showLabel ? "theme-toggle--labelled" : "icon-button"}`}
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={theme === "dark"}
      title={label}
    >
      {theme === "light" ? <Moon size={18} strokeWidth={1.5} /> : <Sun size={18} strokeWidth={1.5} />}
      {showLabel && <span>{label}</span>}
    </button>
  );
}
