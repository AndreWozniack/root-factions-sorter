// VIEW - Mural de resultados do sorteio

"use client";

import React, { useState } from "react";
import { SorterResult, ReachInfo, MatchSetup } from "../hooks/useSorter";
import {
  DECK_IMAGES,
  MAP_IMAGES,
  getFactionById,
  type FactionId,
} from "../models/factions";
import { Translation } from "../models/i18n";
import { LockIcon, RerollIcon, UnlockIcon } from "./Icons";

interface ResultsProps {
  results: SorterResult[];
  reachInfo: ReachInfo | null;
  matchSetup: MatchSetup;
  pinnedFactions: Record<string, FactionId>;
  isShuffling: boolean;
  playerCount: number;
  selectedCount: number;
  onReroll: (index: number) => void;
  onTogglePin: (player: string, factionId: FactionId) => void;
  t: Translation;
}

export default function Results({
  results,
  reachInfo,
  matchSetup,
  pinnedFactions,
  isShuffling,
  playerCount,
  selectedCount,
  onReroll,
  onTogglePin,
  t,
}: ResultsProps) {
  const [copied, setCopied] = useState(false);

  if (isShuffling) return null;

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

  if (results.length === 0) {
    return (
      <section className="hidden rounded-[3px] border-2 border-dashed border-ink/50 bg-paper-light/70 p-6 text-center lg:block">
        <h2 className="font-display text-2xl font-black text-ink">
          {t.readyToDraw}
        </h2>
        <p className="mt-2 text-sm text-ink-soft">{t.readyToDrawHint}</p>
        <div className="mt-4 flex justify-center gap-3 text-xs font-bold tracking-wide text-ink-soft uppercase">
          <span className="border-2 border-ink/40 bg-paper px-3 py-1">
            {t.playerCount.replace("{count}", String(playerCount))}
          </span>
          <span className="border-2 border-ink/40 bg-paper px-3 py-1">
            {selectedCount} {t.factionsSelected}
          </span>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-[3px] border-2 border-ink bg-paper-light p-4 shadow-heavy sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2 border-b-2 border-ink/20 pb-3">
        <h2 className="font-display text-2xl font-black sm:text-3xl">
          {t.resultsTitle}
        </h2>
        {reachInfo && (
          <div
            className={`anim-stamp shrink-0 border-[3px] px-2.5 py-1 text-right ${
              reachInfo.valid
                ? "border-moss text-moss"
                : "border-rust text-rust"
            }`}
          >
            <div className="font-display text-sm font-black tracking-wide uppercase">
              {reachInfo.valid ? t.validDraw : t.invalidDraw}
            </div>
            <div className="text-xs font-bold">
              {reachInfo.totalReach} / {reachInfo.minReach}+
            </div>
          </div>
        )}
      </div>

      {reachInfo && !reachInfo.valid && (
        <p className="mb-4 border-2 border-rust bg-paper p-2.5 text-xs font-medium text-rust">
          {t.invalidDrawMessage.replace("{count}", String(results.length))}
        </p>
      )}

      {(matchSetup.map || matchSetup.deck) && (
        <div className="mb-4 grid grid-cols-2 gap-3">
          {matchSetup.map && (
            <div className="anim-deal overflow-hidden rounded-[2px] border-2 border-ink bg-paper shadow-heavy-sm">
              <img
                src={MAP_IMAGES[matchSetup.map]}
                alt={t.maps[matchSetup.map]}
                width={220}
                height={96}
                className="h-20 w-full border-b-2 border-ink object-cover"
              />
              <div className="px-2.5 py-1.5">
                <div className="text-[10px] font-bold tracking-wider text-ink-soft uppercase">
                  {t.mapLabel}
                </div>
                <div className="font-display truncate text-base font-extrabold">
                  {t.maps[matchSetup.map]}
                </div>
              </div>
            </div>
          )}
          {matchSetup.deck && (
            <div className="anim-deal overflow-hidden rounded-[2px] border-2 border-ink bg-paper shadow-heavy-sm">
              <img
                src={DECK_IMAGES[matchSetup.deck]}
                alt={t.decks[matchSetup.deck]}
                width={220}
                height={96}
                className="h-20 w-full border-b-2 border-ink object-cover"
              />
              <div className="px-2.5 py-1.5">
                <div className="text-[10px] font-bold tracking-wider text-ink-soft uppercase">
                  {t.deckLabel}
                </div>
                <div className="font-display truncate text-base font-extrabold">
                  {t.decks[matchSetup.deck]}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <ol className="grid gap-3 sm:grid-cols-2">
        {results.map((item, index) => {
          const faction = getFactionById(item.factionId);
          const isPinned = pinnedFactions[item.player] === item.factionId;
          const tilt =
            index % 2 === 0 ? "sm:-rotate-[0.4deg]" : "sm:rotate-[0.4deg]";

          return (
            <li
              key={`${item.player}-${item.factionId}-${index}`}
              className={`anim-deal flex flex-col justify-between overflow-hidden rounded-[2px] border-2 border-ink bg-paper shadow-heavy-sm transition-transform hover:-translate-y-0.5 ${tilt}`}
              style={{ animationDelay: `${index * 70}ms` }}
            >
              {/* Faixa superior com cor da facção e ordem de turno */}
              <div
                className="flex items-center justify-between gap-2 border-b-2 border-ink px-3 py-1.5 text-paper-light"
                style={{ backgroundColor: faction?.color ?? "#2a1d12" }}
              >
                <span className="font-display text-xs font-black tracking-wider uppercase">
                  {index + 1}º · {item.player}
                </span>
                {faction && (
                  <span className="border border-paper-light/60 bg-ink/30 px-1.5 py-0.5 text-[11px] font-bold">
                    {faction.reach}
                  </span>
                )}
              </div>

              {/* Retrato grande + nome da facção */}
              <div className="flex flex-1 items-center gap-3 p-3">
                {faction && (
                  <img
                    src={faction.image}
                    alt={t.factionNames[item.factionId]}
                    width={80}
                    height={80}
                    className="size-20 shrink-0 rounded-[2px] border-2 border-ink bg-paper-light object-contain p-1 shadow-[2px_2px_0_rgba(30,18,8,0.4)]"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold tracking-wide text-ink-soft uppercase">
                    {item.player}
                  </div>
                  <div className="font-display text-lg leading-tight font-black text-ink">
                    {t.factionNames[item.factionId]}
                  </div>
                </div>
              </div>

              {/* Ações táteis do card */}
              <div className="flex border-t-2 border-ink/30 bg-paper-dark/30">
                <button
                  type="button"
                  onClick={() => onTogglePin(item.player, item.factionId)}
                  aria-label={`${isPinned ? t.unlockFaction : t.lockFaction}: ${item.player}`}
                  aria-pressed={isPinned}
                  title={isPinned ? t.unlockFaction : t.lockFaction}
                  className={`flex flex-1 items-center justify-center gap-1.5 border-r-2 border-ink/30 py-2 text-xs font-bold uppercase transition-colors ${
                    isPinned
                      ? "bg-moss text-paper-light"
                      : "text-ink hover:bg-paper-dark/50"
                  }`}
                >
                  {isPinned ? <LockIcon /> : <UnlockIcon />}
                </button>
                <button
                  type="button"
                  onClick={() => onReroll(index)}
                  disabled={isPinned}
                  aria-label={`${t.reroll}: ${item.player}`}
                  title={t.reroll}
                  className="flex flex-1 items-center justify-center gap-1.5 py-2 text-xs font-bold text-ink uppercase transition-colors hover:bg-paper-dark/50 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <RerollIcon />
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      <button
        type="button"
        onClick={handleCopy}
        className="mt-4 min-h-11 w-full border-2 border-ink bg-moss px-4 font-bold tracking-wide text-paper-light uppercase shadow-heavy-sm transition-transform active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
      >
        {copied ? t.copied : t.copyResult}
      </button>
    </section>
  );
}
