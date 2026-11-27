// CONTROLLER - Lógica de negócio do sorteio

"use client";

import { useState, useEffect } from "react";
import {
  FACTIONS,
  isValidDraw,
  shuffleArray,
  type FactionId,
} from "../models/factions";

export interface SorterResult {
  player: string;
  factionId: FactionId;
}

export interface ReachInfo {
  valid: boolean;
  totalReach: number;
  minReach: number;
}

export interface HistoryEntry {
  id: number;
  at: number;
  results: SorterResult[];
  reachInfo: ReachInfo;
}

export type SorterError =
  | { type: "needPlayers" }
  | { type: "notEnoughFactions"; players: number; factions: number }
  | null;

const STORAGE_KEY = "root-sorter-state-v1";
const HISTORY_LIMIT = 6;
const ALL_FACTIONS = FACTIONS.map((f) => f.id);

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
  const [results, setResults] = useState<SorterResult[]>([]);
  const [error, setError] = useState<SorterError>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [reachInfo, setReachInfo] = useState<ReachInfo | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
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
        JSON.stringify({ playersInput, selectedFactions, history })
      );
    } catch {
      // ignore
    }
  }, [loaded, playersInput, selectedFactions, history]);

  const toggleFaction = (factionId: FactionId) => {
    setSelectedFactions((prev) =>
      prev.includes(factionId)
        ? prev.filter((f) => f !== factionId)
        : [...prev, factionId]
    );
  };

  const selectAllFactions = () => setSelectedFactions(ALL_FACTIONS);
  const deselectAllFactions = () => setSelectedFactions([]);

  // Countdown
  useEffect(() => {
    if (countdown === null || countdown === 0) return;
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // Sorteio quando countdown chega a 0
  useEffect(() => {
    if (countdown !== 0) return;

    const playerList = parsePlayers(playersInput);
    const shuffledPlayers = shuffleArray(playerList);
    const shuffledFactions = shuffleArray(selectedFactions);

    const newResults: SorterResult[] = shuffledPlayers.map((player, index) => ({
      player,
      factionId: shuffledFactions[index],
    }));

    const validation = isValidDraw(
      playerList.length,
      newResults.map((r) => r.factionId)
    );

    queueMicrotask(() => {
      setReachInfo(validation);
      setResults(newResults);
      setHistory((prev) =>
        [
          {
            id: Date.now(),
            at: Date.now(),
            results: newResults,
            reachInfo: validation,
          },
          ...prev,
        ].slice(0, HISTORY_LIMIT)
      );
      setIsShuffling(false);
      setCountdown(null);
    });
  }, [countdown, playersInput, selectedFactions]);

  const handleShuffle = () => {
    const players = parsePlayers(playersInput);
    if (players.length < 2) {
      setError({ type: "needPlayers" });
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
    setResults([]);
    setError(null);
    setReachInfo(null);
    setIsShuffling(true);
    setCountdown(3);
  };

  // Re-sorteia a facção de um jogador: pega uma facção livre ou troca com outro jogador
  const rerollPlayer = (index: number) => {
    const used = results.map((r) => r.factionId);
    const free = selectedFactions.filter((f) => !used.includes(f));
    const next = [...results];
    if (free.length > 0) {
      next[index] = {
        ...next[index],
        factionId: free[Math.floor(Math.random() * free.length)],
      };
    } else if (results.length > 1) {
      const others = results.map((_, i) => i).filter((i) => i !== index);
      const j = others[Math.floor(Math.random() * others.length)];
      next[index] = { ...next[index], factionId: results[j].factionId };
      next[j] = { ...next[j], factionId: results[index].factionId };
    }
    setResults(next);
    setReachInfo(
      isValidDraw(
        next.length,
        next.map((r) => r.factionId)
      )
    );
  };

  const restoreHistory = (entry: HistoryEntry) => {
    setResults(entry.results);
    setReachInfo(entry.reachInfo);
    setError(null);
  };

  const clearHistory = () => setHistory([]);

  return {
    playersInput,
    selectedFactions,
    results,
    error,
    isShuffling,
    countdown,
    reachInfo,
    history,
    playerCount: parsePlayers(playersInput).length,
    setPlayersInput,
    toggleFaction,
    selectAllFactions,
    deselectAllFactions,
    handleShuffle,
    rerollPlayer,
    restoreHistory,
    clearHistory,
  };
}
