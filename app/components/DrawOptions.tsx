// VIEW - Opções do sorteio e fixação de facções

import React from "react";
import { FACTIONS, type FactionId } from "../models/factions";
import type { SorterOptions } from "../hooks/useSorter";
import type { Translation } from "../models/i18n";

interface DrawOptionsProps {
  options: SorterOptions;
  players: string[];
  pinnedFactions: Record<string, FactionId>;
  onToggle: (key: keyof SorterOptions) => void;
  onSetPin: (player: string, factionId: FactionId | "") => void;
  onClearPins: () => void;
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
  players,
  pinnedFactions,
  onToggle,
  onSetPin,
  onClearPins,
  t,
}: DrawOptionsProps) {
  const hasPins = Object.keys(pinnedFactions).length > 0;

  return (
    <section className="rounded-[3px] border-2 border-ink bg-paper-light p-4 shadow-heavy sm:p-6">
      <h2 className="font-display mb-3 text-xl font-extrabold">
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
            <span className="text-sm leading-snug font-medium">{t[key]}</span>
          </label>
        ))}
      </div>

      {players.length > 0 && (
        <div className="mt-4 border-t-2 border-ink/20 pt-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-extrabold">
              {t.pinFactions}
            </h3>
            {hasPins && (
              <button
                type="button"
                onClick={onClearPins}
                className="border-2 border-ink bg-paper px-2 py-0.5 text-xs font-bold uppercase shadow-heavy-sm active:translate-x-px active:translate-y-px active:shadow-none"
              >
                {t.clearPins}
              </button>
            )}
          </div>

          <ul className="grid gap-2 sm:grid-cols-2">
            {players.map((player, index) => {
              const pinned = pinnedFactions[player] ?? "";
              return (
                <li
                  key={`${player}-${index}`}
                  className="flex items-center justify-between gap-2 rounded-[2px] border-2 border-ink bg-paper px-3 py-1.5"
                >
                  <span className="min-w-0 truncate text-sm font-bold">
                    {player}
                  </span>
                  <select
                    aria-label={`${t.pinFactions}: ${player}`}
                    value={pinned}
                    onChange={(e) =>
                      onSetPin(player, e.target.value as FactionId | "")
                    }
                    className="max-w-[11rem] shrink-0 rounded-[2px] border border-ink bg-paper-light px-2 py-1 text-xs font-bold text-ink"
                  >
                    <option value="">{t.randomFaction}</option>
                    {FACTIONS.map((faction) => (
                      <option key={faction.id} value={faction.id}>
                        {t.factionNames[faction.id]} ({faction.reach})
                      </option>
                    ))}
                  </select>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
