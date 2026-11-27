// VIEW - Seletor de idioma

import React from "react";
import { Language, languageFlags, languageNames } from "../models/i18n";

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const languages: Language[] = ["pt-BR", "en-US", "es-ES"];

export default function LanguageSelector({
  currentLanguage,
  onLanguageChange,
}: LanguageSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex border-2 border-ink bg-paper-light shadow-heavy-sm"
    >
      {languages.map((lang) => {
        const active = lang === currentLanguage;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => onLanguageChange(lang)}
            aria-pressed={active}
            title={languageNames[lang]}
            className={`min-h-11 min-w-12 px-3 text-xl ${
              active ? "bg-ink" : "bg-transparent opacity-70"
            } ${lang !== "pt-BR" ? "border-l-2 border-ink" : ""}`}
          >
            <span aria-hidden>{languageFlags[lang]}</span>
            <span className="sr-only">{languageNames[lang]}</span>
          </button>
        );
      })}
    </div>
  );
}
