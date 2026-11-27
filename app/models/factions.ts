// MODEL - Definição de dados e validações

export type FactionId =
  | "marquise"
  | "eyrie"
  | "alliance"
  | "vagabond1"
  | "vagabond2"
  | "cult"
  | "riverfolk"
  | "duchy"
  | "corvid"
  | "lord"
  | "keepers";

export interface Faction {
  id: FactionId;
  reach: number;
  color: string;
}

export const FACTIONS: Faction[] = [
  { id: "marquise", reach: 10, color: "#d9731a" },
  { id: "lord", reach: 9, color: "#8a2a2a" },
  { id: "keepers", reach: 8, color: "#4a5560" },
  { id: "duchy", reach: 8, color: "#a8683a" },
  { id: "eyrie", reach: 7, color: "#2f5fa8" },
  { id: "vagabond1", reach: 5, color: "#6f6a5e" },
  { id: "vagabond2", reach: 2, color: "#6f6a5e" },
  { id: "riverfolk", reach: 5, color: "#2f8f9d" },
  { id: "alliance", reach: 3, color: "#4c8a3a" },
  { id: "corvid", reach: 3, color: "#5a3a7a" },
  { id: "cult", reach: 2, color: "#b8a01f" },
];

export const MIN_REACH_BY_PLAYERS: Record<number, number> = {
  2: 17,
  3: 18,
  4: 21,
  5: 25,
  6: 28,
};

export function calculateTotalReach(factionIds: FactionId[]): number {
  return factionIds.reduce((total, factionId) => {
    const faction = FACTIONS.find((f) => f.id === factionId);
    return total + (faction?.reach || 0);
  }, 0);
}

export function isValidDraw(
  numPlayers: number,
  selectedFactions: FactionId[]
): { valid: boolean; totalReach: number; minReach: number } {
  const totalReach = calculateTotalReach(selectedFactions);
  const minReach = MIN_REACH_BY_PLAYERS[numPlayers] || 0;

  return {
    valid: totalReach >= minReach,
    totalReach,
    minReach,
  };
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
