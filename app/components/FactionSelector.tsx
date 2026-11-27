// VIEW - Seletor de facções

import React from "react";
import {
  FACTIONS,
  EXPANSION_PRESETS,
  type ExpansionId,
  type FactionId,
} from "../models/factions";
import { Translation } from "../models/i18n";

interface FactionSelectorProps {
  selectedFactions: FactionId[];
  onToggle: (factionId: FactionId) => void;
  onToggleExpansion: (expansionId: ExpansionId) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  t: Translation;
}

const smallBtn =
  "min-h-10 rounded-[2px] border-2 border-ink bg-paper px-3 text-sm font-bold uppercase tracking-wide shadow-heavy-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none";

export default function FactionSelector({
  selectedFactions,
  onToggle,
  onToggleExpansion,
  onSelectAll,
  onDeselectAll,
  t,
}: FactionSelectorProps) {
  return (
    <section className="rounded-[3px] border-2 border-ink bg-paper-light p-4 shadow-heavy sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-xl font-extrabold">
          {t.factionsAvailable}
        </h2>
        <div className="flex gap-2">
          <button type="button" onClick={onSelectAll} className={smallBtn}>
            {t.selectAll}
          </button>
          <button type="button" onClick={onDeselectAll} className={smallBtn}>
            {t.selectNone}
          </button>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-xs font-bold tracking-wide text-ink-soft uppercase">
          {t.expansionsLabel}:
        </span>
        {EXPANSION_PRESETS.map((preset) => {
          const active = preset.factions.every((f) =>
            selectedFactions.includes(f)
          );
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onToggleExpansion(preset.id)}
              aria-pressed={active}
              className={`min-h-8 rounded-[2px] border-2 border-ink px-2.5 text-xs font-bold uppercase transition-colors ${
                active
                  ? "bg-moss text-paper-light"
                  : "bg-paper text-ink-soft hover:bg-paper-dark/60"
              }`}
            >
              {t.expansions[preset.id]}
            </button>
          );
        })}
      </div>

      <ul className="grid gap-2">
        {FACTIONS.map((faction) => {
          const isSelected = selectedFactions.includes(faction.id);
          return (
            <li key={faction.id}>
              <label
                className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-[2px] border-2 border-ink py-2 pr-3 pl-4 transition-colors ${
                  isSelected
                    ? "bg-paper shadow-heavy-sm"
                    : "bg-paper-dark/50 text-ink-soft"
                }`}
                style={{
                  borderLeftWidth: 10,
                  borderLeftColor: isSelected ? faction.color : "#8a7a5c",
                }}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => onToggle(faction.id)}
                  className="size-6 shrink-0 cursor-pointer accent-[#2f4a2a]"
                />
                <img
                  src={faction.image}
                  alt=""
                  width={36}
                  height={36}
                  className={`size-9 shrink-0 rounded-[2px] border border-ink/40 bg-paper-light object-contain p-0.5 ${
                    isSelected ? "" : "opacity-50 grayscale"
                  }`}
                />
                <span
                  className={`flex-1 leading-tight font-medium ${
                    isSelected ? "" : "line-through decoration-1"
                  }`}
                >
                  {t.factionNames[faction.id]}
                </span>
                <span
                  className="font-display min-w-9 border-2 border-ink bg-paper-light px-2 py-0.5 text-center text-lg font-extrabold"
                  title={t.reachShort}
                >
                  {faction.reach}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-center text-sm text-ink-soft">
        {selectedFactions.length} {t.factionsSelected}
      </p>
    </section>
  );
}
