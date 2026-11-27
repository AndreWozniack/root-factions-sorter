// MAIN PAGE - Orquestração dos componentes (MVC)

"use client";

import React, { useEffect } from "react";
import { useSorter } from "./hooks/useSorter";
import { useLanguage } from "./hooks/useLanguage";
import {
  Header,
  FactionReference,
  PlayerInput,
  FactionSelector,
  DrawOptions,
  ShuffleButton,
  Countdown,
  Results,
  History,
  LanguageSelector,
} from "./components";

export default function RootSorter() {
  const {
    playersInput,
    players,
    playerCount,
    selectedFactions,
    options,
    pinnedFactions,
    results,
    matchSetup,
    error,
    isShuffling,
    countdown,
    reachInfo,
    history,
    setPlayersInput,
    toggleFaction,
    toggleExpansion,
    selectAllFactions,
    deselectAllFactions,
    toggleOption,
    setPlayerPin,
    toggleResultPin,
    clearPins,
    handleShuffle,
    rerollPlayer,
    restoreHistory,
    clearHistory,
  } = useSorter();

  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // ignore registration errors in unsupported/dev contexts
      });
    }
  }, []);

  const errorText =
    error?.type === "needPlayers"
      ? t.errorNeedPlayers
      : error?.type === "tooManyPlayers"
        ? t.errorTooManyPlayers
        : error?.type === "duplicatePin"
          ? t.errorDuplicatePin
          : error?.type === "notEnoughFactions"
            ? t.errorNotEnoughFactions
                .replace("{players}", String(error.players))
                .replace("{factions}", String(error.factions))
            : error?.type === "impossibleReach"
              ? t.errorImpossibleReach
                  .replace("{players}", String(error.players))
                  .replace("{minReach}", String(error.minReach))
              : null;

  return (
    <main className="mx-auto flex max-w-[88rem] flex-col gap-6 px-4 pt-5 pb-32 sm:gap-8 sm:px-6 sm:pt-8 lg:px-8 lg:pb-12">
      <div className="flex justify-end">
        <LanguageSelector
          currentLanguage={language}
          onLanguageChange={setLanguage}
        />
      </div>

      <Header t={t} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_520px] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,1fr)_580px]">
        {/* Coluna direita no desktop (sticky e sempre visível); aparece no topo no mobile quando há resultado */}
        <div className="order-first flex flex-col gap-4 lg:order-last lg:sticky lg:top-6">
          <ShuffleButton
            isShuffling={isShuffling}
            onClick={handleShuffle}
            t={t}
          />

          {errorText && (
            <p
              role="alert"
              className="border-2 border-rust bg-paper-light p-3 text-center font-bold text-rust shadow-heavy-sm"
            >
              {errorText}
            </p>
          )}

          {countdown !== null && countdown > 0 && (
            <Countdown countdown={countdown} t={t} />
          )}

          <Results
            results={results}
            reachInfo={reachInfo}
            matchSetup={matchSetup}
            pinnedFactions={pinnedFactions}
            isShuffling={isShuffling}
            playerCount={playerCount}
            selectedCount={selectedFactions.length}
            onReroll={rerollPlayer}
            onTogglePin={toggleResultPin}
            t={t}
          />
        </div>

        {/* Coluna esquerda no desktop: configuração da partida */}
        <div className="flex min-w-0 flex-col gap-6">
          <div className="grid gap-6 md:grid-cols-2 md:items-start lg:grid-cols-1">
            <PlayerInput
              value={playersInput}
              count={playerCount}
              onChange={setPlayersInput}
              t={t}
            />
            <FactionSelector
              selectedFactions={selectedFactions}
              onToggle={toggleFaction}
              onToggleExpansion={toggleExpansion}
              onSelectAll={selectAllFactions}
              onDeselectAll={deselectAllFactions}
              t={t}
            />
          </div>

          <DrawOptions
            options={options}
            players={players}
            pinnedFactions={pinnedFactions}
            onToggle={toggleOption}
            onSetPin={setPlayerPin}
            onClearPins={clearPins}
            t={t}
          />

          <History
            history={history}
            onRestore={restoreHistory}
            onClear={clearHistory}
            t={t}
          />

          <FactionReference t={t} />
        </div>
      </div>

      <footer className="border-t-2 border-ink/25 pt-4 text-center text-xs leading-relaxed text-ink-soft">
        <p>{t.credits}</p>
        <p className="mt-1 flex justify-center gap-4 font-bold">
          <a
            href="https://ledergames.com/products/root-a-game-of-woodland-might-and-right"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-ink"
          >
            Leder Games
          </a>
          <a
            href="https://www.therootdatabase.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-ink"
          >
            The Root Database
          </a>
        </p>
      </footer>
    </main>
  );
}
