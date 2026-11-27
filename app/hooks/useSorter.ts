// CONTROLLER - Lógica de negócio do sorteio

"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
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
  | { type: "duplicatePin" }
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

function mapOutcomeError(
  reason: "notEnoughFactions" | "impossibleReach" | "duplicatePin",
  playerCount: number,
  factionsCount: number
): SorterError {
  if (reason === "duplicatePin") return { type: "duplicatePin" };
  if (reason === "impossibleReach") {
    return {
      type: "impossibleReach",
      players: playerCount,
      minReach: MIN_REACH_BY_PLAYERS[playerCount] ?? 0,
    };
  }
  return {
    type: "notEnoughFactions",
    players: playerCount,
    factions: factionsCount,
  };
}

export function useSorter() {
  const [playersInput, setPlayersInput] = useState("");
  const [selectedFactions, setSelectedFactions] =
    useState<FactionId[]>(ALL_FACTIONS);
  const [options, setOptions] = useState<SorterOptions>(DEFAULT_OPTIONS);
  const [pinnedFactions, setPinnedFactions] = useState<
    Record<string, FactionId>
  >({});
  const [results, setResults] = useState<SorterResult[]>([]);
  const [matchSetup, setMatchSetup] = useState<MatchSetup>({});
  const [error, setError] = useState<SorterError>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [reachInfo, setReachInfo] = useState<ReachInfo | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [activeHistoryId, setActiveHistoryId] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  const players = useMemo(() => parsePlayers(playersInput), [playersInput]);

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
          if (saved.pinnedFactions && typeof saved.pinnedFactions === "object") {
            setPinnedFactions(saved.pinnedFactions);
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
        JSON.stringify({
          playersInput,
          selectedFactions,
          history,
          options,
          pinnedFactions,
        })
      );
    } catch {
      // ignore
    }
  }, [loaded, playersInput, selectedFactions, history, options, pinnedFactions]);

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

  const setPlayerPin = (player: string, factionId: FactionId | "") => {
    setPinnedFactions((prev) => {
      const next = { ...prev };
      if (!factionId) {
        delete next[player];
        return next;
      }
      // Garante que nenhum outro jogador fique fixado com a mesma facção
      for (const [key, val] of Object.entries(next)) {
        if (val === factionId && key !== player) {
          delete next[key];
        }
      }
      next[player] = factionId;
      return next;
    });
    if (factionId && !selectedFactions.includes(factionId)) {
      setSelectedFactions((prev) => [...prev, factionId]);
    }
  };

  const toggleResultPin = (player: string, factionId: FactionId) => {
    setPinnedFactions((prev) => {
      if (prev[player] === factionId) {
        const next = { ...prev };
        delete next[player];
        return next;
      }
      const next = { ...prev };
      for (const [key, val] of Object.entries(next)) {
        if (val === factionId && key !== player) {
          delete next[key];
        }
      }
      next[player] = factionId;
      return next;
    });
  };

  const clearPins = () => setPinnedFactions({});

  const performDraw = useCallback(() => {
    const playerList = parsePlayers(playersInput);
    const outcome = drawFactions(playerList, selectedFactions, {
      ensureValidReach: options.ensureValidReach,
      enforceVagabondRule: true,
      pinnedFactions,
    });

    if (!outcome.ok) {
      setError(
        mapOutcomeError(
          outcome.reason,
          playerList.length,
          selectedFactions.length
        )
      );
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
  }, [playersInput, selectedFactions, options, pinnedFactions]);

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
    if (players.length < 2) {
      setError({ type: "needPlayers" });
      return;
    }
    if (players.length > MAX_PLAYERS) {
      setError({ type: "tooManyPlayers" });
      return;
    }

    // Valida antes da contagem se é possível sortear com as facções/fixações atuais
    const preCheck = drawFactions(players, selectedFactions, {
      ensureValidReach: options.ensureValidReach,
      enforceVagabondRule: true,
      pinnedFactions,
    });
    if (!preCheck.ok) {
      setError(
        mapOutcomeError(
          preCheck.reason,
          players.length,
          selectedFactions.length
        )
      );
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

  // Re-sorteia a facção de um jogador (se não estiver fixada) e mantém o histórico sincronizado
  const rerollPlayer = (index: number) => {
    const target = results[index];
    if (!target || pinnedFactions[target.player]) return;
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
    players,
    playerCount: players.length,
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
  };
}
