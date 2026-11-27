// VIEW - Exibição dos resultados

"use client";

import React, { useState } from "react";
import { SorterResult, ReachInfo, MatchSetup } from "../hooks/useSorter";
import { getFactionById, type FactionId } from "../models/factions";
import { Translation } from "../models/i18n";

interface ResultsProps {
  results: SorterResult[];
  reachInfo: ReachInfo | null;
  matchSetup: MatchSetup;
  onReroll: (index: number) => void;
  t: Translation;
}

const colorOf = (id: FactionId) => getFactionById(id)?.color ?? "#2a1d12";
const imageOf = (id: FactionId) => getFactionById(id)?.image;

export default function Results({
  results,
  reachInfo,
  matchSetup,
  onReroll,
  t,
}: ResultsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const lines = results.map(
      (r, idx) => `${idx + 1}. ${r.player}: ${t.factionNames[r.factionId]}`
    );
    if (matchSetup.map) {
      lines.push(`${t.mapLabel}: ${t.maps[matchSetup.map]}`);
    }
    if (matchSetup.deck) {
      lines.push(`${t.deckLabel}: ${t.decks[matchSetup.deck]}`);
    }
    const text = lines.join("\n");
    try {
      if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
        await navigator.share({ title: t.resultsTitle, text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // usuário cancelou o share ou clipboard bloqueado
    }
  };

  return (
    <section className="rounded-[3px] border-2 border-ink bg-paper-light p-4 shadow-heavy sm:p-6">
      <h2 className="font-display mb-4 text-center text-3xl font-black sm:text-4xl">
        {t.resultsTitle}
      </h2>

      {reachInfo && (
        <div
          className={`anim-stamp mx-auto mb-5 max-w-md -rotate-1 border-[3px] p-3 text-center ${
            reachInfo.valid
              ? "border-moss text-moss"
              : "border-rust text-rust"
          }`}
        >
          <div className="font-display text-2xl font-black tracking-wide uppercase">
            {reachInfo.valid ? t.validDraw : t.invalidDraw}
          </div>
          <div className="font-bold">
            {t.totalReach}: {reachInfo.totalReach} · {t.minRecommended}:{" "}
            {reachInfo.minReach}
          </div>
          {!reachInfo.valid && (
            <p className="mt-1 text-sm font-medium">
              {t.invalidDrawMessage.replace("{count}", String(results.length))}
            </p>
          )}
        </div>
      )}

      {(matchSetup.map || matchSetup.deck) && (
        <div className="mb-4 flex flex-wrap justify-center gap-2">
          {matchSetup.map && (
            <span className="border-2 border-ink bg-paper px-3 py-1 text-sm font-bold shadow-heavy-sm">
              {t.mapLabel}: {t.maps[matchSetup.map]}
            </span>
          )}
          {matchSetup.deck && (
            <span className="border-2 border-ink bg-paper px-3 py-1 text-sm font-bold shadow-heavy-sm">
              {t.deckLabel}: {t.decks[matchSetup.deck]}
            </span>
          )}
        </div>
      )}

      <ol className="grid gap-3">
        {results.map((item, index) => (
          <li
            key={`${item.player}-${index}`}
            className="anim-rise flex items-center gap-3 border-2 border-ink bg-paper py-2 pr-2 pl-4 shadow-heavy-sm"
            style={{
              animationDelay: `${index * 80}ms`,
              borderLeftWidth: 12,
              borderLeftColor: colorOf(item.factionId),
            }}
          >
            <span className="font-display grid size-8 shrink-0 place-items-center border-2 border-ink bg-paper-light text-sm font-black">
              {index + 1}º
            </span>
            {imageOf(item.factionId) && (
              <img
                src={imageOf(item.factionId)}
                alt={t.factionNames[item.factionId]}
                width={44}
                height={44}
                className="size-11 shrink-0 rounded-[2px] border-2 border-ink bg-paper-light object-contain p-0.5"
              />
            )}
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm text-ink-soft">{item.player}</div>
              <div className="font-display text-xl leading-tight font-extrabold">
                {t.factionNames[item.factionId]}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onReroll(index)}
              aria-label={`${t.reroll}: ${item.player}`}
              title={t.reroll}
              className="grid size-12 shrink-0 place-items-center border-2 border-ink bg-paper-light text-2xl active:translate-x-px active:translate-y-px"
            >
              ↻
            </button>
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={handleCopy}
        className="mt-5 min-h-12 w-full border-2 border-ink bg-moss px-4 font-bold tracking-wide text-paper-light uppercase shadow-heavy-sm active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
      >
        {copied ? t.copied : t.copyResult}
      </button>
    </section>
  );
}
