// CONTROLLER - Lógica de negócio do sorteio

"use client";

import { useState, useEffect, useCallback } from "react";
import {
  FACTIONS,
  EXPANSION_PRESETS,
  MIN_REACH_BY_PLAYERS,
  isValidDraw,
  drawFactions,
  rerollPlayerFaction,
  drawMatchSetup,
  type ExpansionId,
  type FactionId,
  type MatchSetup,
  type ReachInfo,
  type SorterResult,
} from "../models/factions";

export type { SorterResult, ReachInfo, MatchSetup };

export interface HistoryEntry {
  id: number;
  at: number;
  results: SorterResult[];
  reachInfo: ReachInfo;
  matchSetup?: MatchSetup;
}

export interface SorterOptions {
  ensureValidReach: boolean;
  instantDraw: boolean;
  drawMap: boolean;
  drawDeck: boolean;
}

export type SorterError =
  | { type: "needPlayers" }
  | { type: "tooManyPlayers" }
  | { type: "notEnoughFactions"; players: number; factions: number }
  | { type: "impossibleReach"; players: number; minReach: number }
  | null;

const STORAGE_KEY = "root-sorter-state-v1";
const HISTORY_LIMIT = 6;
const MAX_PLAYERS = 6;
const ALL_FACTIONS = FACTIONS.map((f) => f.id);

const DEFAULT_OPTIONS: SorterOptions = {
  ensureValidReach: true,
  instantDraw: false,
  drawMap: false,
  drawDeck: false,
};

function parsePlayers(input: string): string[] {
  return input
    .split("\n")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function useSorter() {
  const [playersInput, setPlayersInput] = useState("");
  const [selectedFactions, setSelectedFactions] =
    useState<FactionId[]>(ALL_FACTIONS);
  const [options, setOptions] = useState<SorterOptions>(DEFAULT_OPTIONS);
  const [results, setResults] = useState<SorterResult[]>([]);
  const [matchSetup, setMatchSetup] = useState<MatchSetup>({});
  const [error, setError] = useState<SorterError>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [reachInfo, setReachInfo] = useState<ReachInfo | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [activeHistoryId, setActiveHistoryId] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Carrega estado salvo (depois da hidratação, evita mismatch SSR)
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          if (typeof saved.playersInput === "string")
            setPlayersInput(saved.playersInput);
          if (Array.isArray(saved.selectedFactions))
            setSelectedFactions(
              saved.selectedFactions.filter((id: FactionId) =>
                ALL_FACTIONS.includes(id)
              )
            );
          if (Array.isArray(saved.history)) setHistory(saved.history);
          if (saved.options && typeof saved.options === "object") {
            setOptions({ ...DEFAULT_OPTIONS, ...saved.options });
          }
        }
      } catch {
        // storage indisponível ou corrompido: segue com padrão
      }
      setLoaded(true);
    });
  }, []);

  // Salva alterações
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ playersInput, selectedFactions, history, options })
      );
    } catch {
      // ignore
    }
  }, [loaded, playersInput, selectedFactions, history, options]);

  const toggleFaction = (factionId: FactionId) => {
    setSelectedFactions((prev) =>
      prev.includes(factionId)
        ? prev.filter((f) => f !== factionId)
        : [...prev, factionId]
    );
  };

  const toggleExpansion = (expansionId: ExpansionId) => {
    const preset = EXPANSION_PRESETS.find((p) => p.id === expansionId);
    if (!preset) return;
    setSelectedFactions((prev) => {
      const allSelected = preset.factions.every((f) => prev.includes(f));
      if (allSelected) {
        return prev.filter((f) => !preset.factions.includes(f));
      }
      return Array.from(new Set([...prev, ...preset.factions]));
    });
  };

  const selectAllFactions = () => setSelectedFactions(ALL_FACTIONS);
  const deselectAllFactions = () => setSelectedFactions([]);

  const toggleOption = (key: keyof SorterOptions) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const performDraw = useCallback(() => {
    const playerList = parsePlayers(playersInput);
    const outcome = drawFactions(playerList, selectedFactions, {
      ensureValidReach: options.ensureValidReach,
      enforceVagabondRule: true,
    });

    if (!outcome.ok) {
      if (outcome.reason === "impossibleReach") {
        setError({
          type: "impossibleReach",
          players: playerList.length,
          minReach: MIN_REACH_BY_PLAYERS[playerList.length] ?? 0,
        });
      } else {
        setError({
          type: "notEnoughFactions",
          players: playerList.length,
          factions: selectedFactions.length,
        });
      }
      setIsShuffling(false);
      setCountdown(null);
      return;
    }

    const setup = drawMatchSetup({
      drawMap: options.drawMap,
      drawDeck: options.drawDeck,
    });
    const entryId = Date.now();

    setReachInfo(outcome.reachInfo);
    setResults(outcome.results);
    setMatchSetup(setup);
    setActiveHistoryId(entryId);
    setHistory((prev) =>
      [
        {
          id: entryId,
          at: entryId,
          results: outcome.results,
          reachInfo: outcome.reachInfo,
          matchSetup: setup,
        },
        ...prev,
      ].slice(0, HISTORY_LIMIT)
    );
    setIsShuffling(false);
    setCountdown(null);
  }, [playersInput, selectedFactions, options]);

  // Countdown
  useEffect(() => {
    if (countdown === null || countdown === 0) return;
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // Sorteio quando countdown chega a 0
  useEffect(() => {
    if (countdown !== 0) return;
    queueMicrotask(() => {
      performDraw();
    });
  }, [countdown, performDraw]);

  const handleShuffle = () => {
    const players = parsePlayers(playersInput);
    if (players.length < 2) {
      setError({ type: "needPlayers" });
      return;
    }
    if (players.length > MAX_PLAYERS) {
      setError({ type: "tooManyPlayers" });
      return;
    }
    if (players.length > selectedFactions.length) {
      setError({
        type: "notEnoughFactions",
        players: players.length,
        factions: selectedFactions.length,
      });
      return;
    }

    // Valida antes da contagem se é possível atingir o alcance quando ensureValidReach está ativo
    const preCheck = drawFactions(players, selectedFactions, {
      ensureValidReach: options.ensureValidReach,
      enforceVagabondRule: true,
    });
    if (!preCheck.ok) {
      if (preCheck.reason === "impossibleReach") {
        setError({
          type: "impossibleReach",
          players: players.length,
          minReach: MIN_REACH_BY_PLAYERS[players.length] ?? 0,
        });
      } else {
        setError({
          type: "notEnoughFactions",
          players: players.length,
          factions: selectedFactions.length,
        });
      }
      return;
    }

    setResults([]);
    setMatchSetup({});
    setError(null);
    setReachInfo(null);

    if (options.instantDraw) {
      performDraw();
      return;
    }

    setIsShuffling(true);
    setCountdown(3);
  };

  // Re-sorteia a facção de um jogador e mantém o histórico sincronizado
  const rerollPlayer = (index: number) => {
    const next = rerollPlayerFaction(results, index, selectedFactions, true);
    const nextReach = isValidDraw(
      next.length,
      next.map((r) => r.factionId)
    );
    setResults(next);
    setReachInfo(nextReach);
    if (activeHistoryId !== null) {
      setHistory((prev) =>
        prev.map((entry) =>
          entry.id === activeHistoryId
            ? { ...entry, results: next, reachInfo: nextReach }
            : entry
        )
      );
    }
  };

  const restoreHistory = (entry: HistoryEntry) => {
    setResults(entry.results);
    setReachInfo(entry.reachInfo);
    setMatchSetup(entry.matchSetup ?? {});
    setActiveHistoryId(entry.id);
    setError(null);
  };

  const clearHistory = () => {
    setHistory([]);
    setActiveHistoryId(null);
  };

  return {
    playersInput,
    selectedFactions,
    options,
    results,
    matchSetup,
    error,
    isShuffling,
    countdown,
    reachInfo,
    history,
    playerCount: parsePlayers(playersInput).length,
    setPlayersInput,
    toggleFaction,
    toggleExpansion,
    selectAllFactions,
    deselectAllFactions,
    toggleOption,
    handleShuffle,
    rerollPlayer,
    restoreHistory,
    clearHistory,
  };
}
