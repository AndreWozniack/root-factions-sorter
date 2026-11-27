// VIEW - Histórico de sorteios

import React from "react";
import { HistoryEntry } from "../hooks/useSorter";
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
          className="min-h-10 border-2 border-ink bg-paper px-3 text-sm font-bold uppercase"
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
              className="flex min-h-12 w-full items-center justify-between gap-3 border-2 border-ink bg-paper px-3 py-2 text-left"
            >
              <span className="truncate">
                {entry.results.map((r) => r.player).join(", ")}
              </span>
              <span className="shrink-0 text-sm text-ink-soft">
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
