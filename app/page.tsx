// MAIN PAGE - Orquestração dos componentes (MVC)

"use client";

import React, { useEffect, useState } from "react";
import { useSorter, type HistoryEntry } from "./hooks/useSorter";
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

type MobileTab = "players" | "factions" | "options" | "results";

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
  const [mobileTab, setMobileTab] = useState<MobileTab>("players");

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

  const onShuffleClick = () => {
    handleShuffle();
    setMobileTab("results");
  };

  const onRestoreHistory = (entry: HistoryEntry) => {
    restoreHistory(entry);
    setMobileTab("results");
  };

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

  const tabs: Array<{ id: MobileTab; label: string; badge?: number }> = [
    { id: "players", label: t.tabPlayers, badge: playerCount || undefined },
    {
      id: "factions",
      label: t.tabFactions,
      badge: selectedFactions.length || undefined,
    },
    { id: "options", label: t.tabOptions },
    {
      id: "results",
      label: t.tabResults,
      badge: results.length || undefined,
    },
  ];

  return (
    <main className="mx-auto flex max-w-[88rem] flex-col gap-5 px-4 pt-5 pb-32 sm:gap-8 sm:px-6 sm:pt-8 lg:px-8 lg:pb-12">
      <div className="flex justify-end">
        <LanguageSelector
          currentLanguage={language}
          onLanguageChange={setLanguage}
        />
      </div>

      <Header t={t} />

      {/* Navegação por abas no celular para evitar rolagem excessiva */}
      <nav
        aria-label="Seções"
        className="grid grid-cols-4 gap-1.5 rounded-[3px] border-2 border-ink bg-paper-light p-1.5 shadow-heavy-sm lg:hidden"
      >
        {tabs.map((tab) => {
          const active = mobileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              aria-current={active ? "page" : undefined}
              className={`min-h-10 rounded-[2px] border-2 px-1 py-1 text-xs font-bold uppercase transition-colors ${
                active
                  ? "border-ink bg-moss text-paper-light"
                  : "border-transparent bg-paper text-ink-soft hover:border-ink/40"
              }`}
            >
              <span className="block truncate">{tab.label}</span>
              {tab.badge !== undefined && (
                <span className="block text-[10px] opacity-85">
                  ({tab.badge})
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_520px] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,1fr)_580px]">
        {/* Coluna direita no desktop (sticky e sempre visível); no mobile exibe o botão fixo e a aba Resultado */}
        <div className="order-first flex flex-col gap-4 lg:order-last lg:sticky lg:top-6">
          <ShuffleButton
            isShuffling={isShuffling}
            onClick={onShuffleClick}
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

          <div
            className={
              mobileTab === "results"
                ? "flex flex-col gap-4"
                : "hidden lg:flex lg:flex-col lg:gap-4"
            }
          >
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
        </div>

        {/* Coluna esquerda no desktop: configuração da partida */}
        <div className="flex min-w-0 flex-col gap-6">
          <div className="grid gap-6 md:grid-cols-2 md:items-start lg:grid-cols-1">
            <div
              className={mobileTab === "players" ? "block" : "hidden lg:block"}
            >
              <PlayerInput
                value={playersInput}
                count={playerCount}
                onChange={setPlayersInput}
                t={t}
              />
            </div>
            <div
              className={
                mobileTab === "factions" ? "block" : "hidden lg:block"
              }
            >
              <FactionSelector
                selectedFactions={selectedFactions}
                onToggle={toggleFaction}
                onToggleExpansion={toggleExpansion}
                onSelectAll={selectAllFactions}
                onDeselectAll={deselectAllFactions}
                t={t}
              />
            </div>
          </div>

          <div
            className={mobileTab === "options" ? "block" : "hidden lg:block"}
          >
            <DrawOptions
              options={options}
              players={players}
              pinnedFactions={pinnedFactions}
              onToggle={toggleOption}
              onSetPin={setPlayerPin}
              onClearPins={clearPins}
              t={t}
            />
          </div>

          <div
            className={mobileTab === "players" ? "block" : "hidden lg:block"}
          >
            <History
              history={history}
              onRestore={onRestoreHistory}
              onClear={clearHistory}
              t={t}
            />
          </div>

          <div
            className={mobileTab === "factions" ? "block" : "hidden lg:block"}
          >
            <FactionReference t={t} />
          </div>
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
