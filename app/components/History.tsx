// VIEW - Histórico de sorteios

import React from "react";
import { HistoryEntry } from "../hooks/useSorter";
import { getFactionById } from "../models/factions";
import { Translation } from "../models/i18n";

interface HistoryProps {
  history: HistoryEntry[];
  onRestore: (entry: HistoryEntry) => void;
  onClear: () => void;
  t: Translation;
}

export default function History({
  history,
  onRestore,
  onClear,
  t,
}: HistoryProps) {
  if (history.length === 0) return null;

  return (
    <section className="rounded-[3px] border-2 border-ink bg-paper-light p-4 shadow-heavy sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-display text-xl font-extrabold">{t.history}</h2>
        <button
          type="button"
          onClick={onClear}
          className="min-h-10 border-2 border-ink bg-paper px-3 text-sm font-bold uppercase shadow-heavy-sm active:translate-x-px active:translate-y-px active:shadow-none"
        >
          {t.clearHistory}
        </button>
      </div>
      <ul className="grid gap-2">
        {history.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              onClick={() => onRestore(entry)}
              className="flex min-h-12 w-full items-center justify-between gap-3 border-2 border-ink bg-paper px-3 py-2 text-left transition-transform hover:-translate-y-px"
            >
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex -space-x-1.5">
                  {entry.results.slice(0, 6).map((r, idx) => {
                    const faction = getFactionById(r.factionId);
                    if (!faction) return null;
                    return (
                      <img
                        key={`${r.player}-${idx}`}
                        src={faction.image}
                        alt=""
                        width={26}
                        height={26}
                        className="size-7 rounded-[2px] border border-ink bg-paper-light object-contain p-0.5"
                      />
                    );
                  })}
                </div>
                <span className="truncate text-sm font-medium">
                  {entry.results.map((r) => r.player).join(", ")}
                </span>
              </div>
              <span className="shrink-0 text-xs font-bold text-ink-soft">
                {new Date(entry.at).toLocaleTimeString(undefined, {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
