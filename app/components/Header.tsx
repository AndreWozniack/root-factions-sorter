// VIEW - Cabeçalho

import React from "react";
import { Translation } from "../models/i18n";

interface HeaderProps {
  t: Translation;
}

export default function Header({ t }: HeaderProps) {
  return (
    <header className="text-center">
      <h1 className="font-display text-[2.1rem] leading-[1.05] font-black tracking-tight text-ink sm:text-6xl">
        {t.title}
      </h1>
      <div
        className="mx-auto my-3 h-[6px] w-40 border-y-2 border-ink"
        aria-hidden
      />
      <p className="text-lg text-ink-soft italic">{t.subtitle}</p>
    </header>
  );
}
