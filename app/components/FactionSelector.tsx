// VIEW - Seletor de facções

import React from "react";
import {
  FACTIONS,
  EXPANSION_PRESETS,
  type ExpansionId,
  type FactionId,
} from "../models/factions";
import { Translation } from "../models/i18n";
import { CheckIcon } from "./Icons";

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

      <ul className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
        {FACTIONS.map((faction) => {
          const isSelected = selectedFactions.includes(faction.id);
          return (
            <li key={faction.id} className="min-w-0">
              <label
                className={`flex min-h-14 min-w-0 cursor-pointer items-center gap-2.5 rounded-[2px] border-2 border-ink py-1.5 pr-2.5 pl-2.5 transition-all ${
                  isSelected
                    ? "bg-paper shadow-heavy-sm hover:-translate-y-px"
                    : "bg-paper-dark/50 text-ink-soft"
                }`}
                style={{
                  borderLeftWidth: 8,
                  borderLeftColor: isSelected ? faction.color : "#8a7a5c",
                }}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => onToggle(faction.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={`grid size-5 shrink-0 place-items-center border-2 border-ink transition-colors ${
                    isSelected
                      ? "bg-moss text-paper-light"
                      : "bg-paper-light text-transparent"
                  }`}
                >
                  <CheckIcon className="size-3.5" />
                </span>
                <img
                  src={faction.image}
                  alt=""
                  width={40}
                  height={40}
                  className={`size-10 shrink-0 rounded-[2px] border border-ink/50 bg-paper-light object-contain p-0.5 transition-all ${
                    isSelected ? "" : "opacity-45 grayscale"
                  }`}
                />
                <span
                  className={`min-w-0 flex-1 text-sm leading-tight font-bold ${
                    isSelected ? "" : "line-through decoration-1"
                  }`}
                >
                  {t.factionNames[faction.id]}
                </span>
                <span
                  className="font-display min-w-8 shrink-0 border-2 border-ink bg-paper-light px-1.5 py-0.5 text-center text-base font-extrabold"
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
