// VIEW - Input de jogadores

import React from "react";
import { Translation } from "../models/i18n";

interface PlayerInputProps {
  value: string;
  count: number;
  onChange: (value: string) => void;
  t: Translation;
}

export default function PlayerInput({
  value,
  count,
  onChange,
  t,
}: PlayerInputProps) {
  return (
    <section className="rounded-[3px] border-2 border-ink bg-paper-light p-4 shadow-heavy sm:p-6">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h2 className="font-display text-xl font-extrabold">{t.playersLabel}</h2>
        <span className="text-sm text-ink-soft">
          {t.playerCount.replace("{count}", String(count))}
        </span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        aria-label={t.playersLabel}
        autoCapitalize="words"
        autoComplete="off"
        spellCheck={false}
        placeholder={t.playersPlaceholder}
        className="block w-full resize-y rounded-[2px] border-2 border-ink bg-paper p-3 text-lg leading-7 text-ink shadow-[inset_2px_2px_0_rgba(30,18,8,0.25)] placeholder:text-ink-soft/60 lg:min-h-[9.5rem]"
      />
    </section>
  );
}
