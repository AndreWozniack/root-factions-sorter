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
  ShuffleButton,
  Countdown,
  Results,
  History,
  LanguageSelector,
} from "./components";

export default function RootSorter() {
  const {
    playersInput,
    playerCount,
    selectedFactions,
    results,
    error,
    isShuffling,
    countdown,
    reachInfo,
    history,
    setPlayersInput,
    toggleFaction,
    selectAllFactions,
    deselectAllFactions,
    handleShuffle,
    rerollPlayer,
    restoreHistory,
    clearHistory,
  } = useSorter();

  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const errorText =
    error?.type === "needPlayers"
      ? t.errorNeedPlayers
      : error?.type === "notEnoughFactions"
        ? t.errorNotEnoughFactions
            .replace("{players}", String(error.players))
            .replace("{factions}", String(error.factions))
        : null;

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pt-5 pb-32 sm:gap-8 sm:px-6 sm:pt-8 sm:pb-12">
      <div className="flex justify-end">
        <LanguageSelector
          currentLanguage={language}
          onLanguageChange={setLanguage}
        />
      </div>

      <Header t={t} />

      {countdown !== null && countdown > 0 && (
        <Countdown countdown={countdown} t={t} />
      )}

      {results.length > 0 && !isShuffling && (
        <Results
          results={results}
          reachInfo={reachInfo}
          onReroll={rerollPlayer}
          t={t}
        />
      )}

      <div className="grid gap-6 md:grid-cols-2 md:items-start md:gap-8">
        <PlayerInput
          value={playersInput}
          count={playerCount}
          onChange={setPlayersInput}
          t={t}
        />
        <FactionSelector
          selectedFactions={selectedFactions}
          onToggle={toggleFaction}
          onSelectAll={selectAllFactions}
          onDeselectAll={deselectAllFactions}
          t={t}
        />
      </div>

      {errorText && (
        <p
          role="alert"
          className="border-2 border-rust bg-paper-light p-3 text-center font-bold text-rust shadow-heavy-sm"
        >
          {errorText}
        </p>
      )}

      <ShuffleButton
        isShuffling={isShuffling}
        onClick={handleShuffle}
        t={t}
      />

      <History
        history={history}
        onRestore={restoreHistory}
        onClear={clearHistory}
        t={t}
      />

      <FactionReference t={t} />
    </main>
  );
}
