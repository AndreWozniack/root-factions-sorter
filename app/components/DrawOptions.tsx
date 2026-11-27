// VIEW - Opções do sorteio

import React from "react";
import type { SorterOptions } from "../hooks/useSorter";
import type { Translation } from "../models/i18n";

interface DrawOptionsProps {
  options: SorterOptions;
  onToggle: (key: keyof SorterOptions) => void;
  t: Translation;
}

const OPTION_KEYS: Array<keyof SorterOptions> = [
  "ensureValidReach",
  "instantDraw",
  "drawMap",
  "drawDeck",
];

export default function DrawOptions({
  options,
  onToggle,
  t,
}: DrawOptionsProps) {
  return (
    <section className="rounded-[3px] border-2 border-ink bg-paper-light p-4 shadow-heavy sm:p-5">
      <h2 className="font-display mb-3 text-lg font-extrabold">
        {t.drawOptions}
      </h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {OPTION_KEYS.map((key) => (
          <label
            key={key}
            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[2px] border-2 border-ink bg-paper px-3 py-2 shadow-heavy-sm"
          >
            <input
              type="checkbox"
              checked={options[key]}
              onChange={() => onToggle(key)}
              className="size-5 shrink-0 cursor-pointer accent-[#2f4a2a]"
            />
            <span className="text-sm font-medium leading-snug">{t[key]}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
