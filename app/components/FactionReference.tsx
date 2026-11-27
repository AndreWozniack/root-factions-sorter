// VIEW - Tabela de referência das facções

import React from "react";
import { FACTIONS, MIN_REACH_BY_PLAYERS } from "../models/factions";
import { Translation } from "../models/i18n";

interface FactionReferenceProps {
  t: Translation;
}

export default function FactionReference({ t }: FactionReferenceProps) {
  return (
    <details className="group rounded-[3px] border-2 border-ink bg-paper-light shadow-heavy">
      <summary className="font-display flex min-h-14 cursor-pointer list-none items-center justify-between gap-2 px-4 text-xl font-extrabold sm:px-6 [&::-webkit-details-marker]:hidden">
        {t.factionReference}
        <span className="text-2xl transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="border-t-2 border-ink p-4 sm:p-6">
        <ul className="grid gap-2 sm:grid-cols-2">
          {FACTIONS.map((faction) => (
            <li
              key={faction.id}
              className="flex items-center justify-between gap-3 border-2 border-ink bg-paper py-2 pr-3 pl-3 shadow-heavy-sm"
              style={{ borderLeftWidth: 8, borderLeftColor: faction.color }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={faction.image}
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 shrink-0 rounded-[2px] border border-ink/50 bg-paper-light object-contain p-0.5"
                />
                <span className="truncate font-bold">
                  {t.factionNames[faction.id]}
                </span>
              </div>
              <span className="font-display text-lg font-extrabold">
                {faction.reach}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 mb-2 font-bold">{t.minReachByPlayers}</p>
        <ul className="flex flex-wrap gap-2">
          {Object.entries(MIN_REACH_BY_PLAYERS).map(([n, reach]) => (
            <li
              key={n}
              className="border-2 border-ink bg-paper px-3 py-1 text-sm"
            >
              {n} {t.players}: <b>{reach}+</b>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
