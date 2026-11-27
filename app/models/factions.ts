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
  | "keepers"
  | "lilypad"
  | "twilight"
  | "knaves";

export type ExpansionId =
  | "base"
  | "riverfolk"
  | "underworld"
  | "marauder"
  | "homeland";
export type MapId = "autumn" | "winter" | "lake" | "mountain";
export type DeckId = "standard" | "exiles";

export interface Faction {
  id: FactionId;
  reach: number;
  color: string;
  image: string;
}

export interface ExpansionPreset {
  id: ExpansionId;
  factions: FactionId[];
}

export interface SorterResult {
  player: string;
  factionId: FactionId;
}

export interface ReachInfo {
  valid: boolean;
  totalReach: number;
  minReach: number;
}

export interface MatchSetup {
  map?: MapId;
  deck?: DeckId;
}

export const FACTIONS: Faction[] = [
  { id: "marquise", reach: 10, color: "#d9731a", image: "/factions/marquise.webp" },
  { id: "lord", reach: 9, color: "#8a2a2a", image: "/factions/lord.webp" },
  { id: "keepers", reach: 8, color: "#4a5560", image: "/factions/keepers.webp" },
  { id: "duchy", reach: 8, color: "#a8683a", image: "/factions/duchy.webp" },
  { id: "eyrie", reach: 7, color: "#2f5fa8", image: "/factions/eyrie.webp" },
  { id: "lilypad", reach: 7, color: "#8c8219", image: "/factions/lilypad.webp" },
  { id: "vagabond1", reach: 5, color: "#6f6a5e", image: "/factions/vagabond.webp" },
  { id: "vagabond2", reach: 2, color: "#6f6a5e", image: "/factions/vagabond.webp" },
  { id: "riverfolk", reach: 5, color: "#2f8f9d", image: "/factions/riverfolk.webp" },
  { id: "twilight", reach: 4, color: "#6b3b2a", image: "/factions/twilight.webp" },
  { id: "knaves", reach: 4, color: "#2f3538", image: "/factions/knaves.webp" },
  { id: "alliance", reach: 3, color: "#4c8a3a", image: "/factions/alliance.webp" },
  { id: "corvid", reach: 3, color: "#5a3a7a", image: "/factions/corvid.webp" },
  { id: "cult", reach: 2, color: "#b8a01f", image: "/factions/cult.webp" },
];

export function getFactionById(id: FactionId): Faction | undefined {
  return FACTIONS.find((f) => f.id === id);
}

export const EXPANSION_PRESETS: ExpansionPreset[] = [
  { id: "base", factions: ["marquise", "eyrie", "alliance", "vagabond1"] },
  { id: "riverfolk", factions: ["riverfolk", "cult", "vagabond2"] },
  { id: "underworld", factions: ["duchy", "corvid"] },
  { id: "marauder", factions: ["lord", "keepers"] },
  { id: "homeland", factions: ["lilypad", "twilight", "knaves"] },
];

export const MAPS: MapId[] = ["autumn", "winter", "lake", "mountain"];
export const DECKS: DeckId[] = ["standard", "exiles"];

export const MAP_IMAGES: Record<MapId, string> = {
  autumn: "/maps/autumn.webp",
  winter: "/maps/winter.webp",
  lake: "/maps/lake.webp",
  mountain: "/maps/mountain.webp",
};

export const DECK_IMAGES: Record<DeckId, string> = {
  standard: "/decks/standard.webp",
  exiles: "/decks/exiles.webp",
};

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
): ReachInfo {
  const totalReach = calculateTotalReach(selectedFactions);
  const minReach = MIN_REACH_BY_PLAYERS[numPlayers] ?? 0;
  const supportedCount = numPlayers in MIN_REACH_BY_PLAYERS;

  return {
    valid: supportedCount && totalReach >= minReach,
    totalReach,
    minReach,
  };
}

export function satisfiesVagabondRule(factionIds: FactionId[]): boolean {
  return !factionIds.includes("vagabond2") || factionIds.includes("vagabond1");
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getAllCombinations(
  pool: FactionId[],
  size: number
): FactionId[][] {
  const result: FactionId[][] = [];
  function backtrack(start: number, current: FactionId[]) {
    if (current.length === size) {
      result.push([...current]);
      return;
    }
    for (let i = start; i <= pool.length - (size - current.length); i++) {
      current.push(pool[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }
  backtrack(0, []);
  return result;
}

export interface DrawOptions {
  ensureValidReach?: boolean;
  enforceVagabondRule?: boolean;
  pinnedFactions?: Record<string, FactionId>;
}

export type DrawOutcome =
  | { ok: true; results: SorterResult[]; reachInfo: ReachInfo }
  | {
      ok: false;
      reason: "notEnoughFactions" | "impossibleReach" | "duplicatePin";
    };

export function drawFactions(
  players: string[],
  availableFactions: FactionId[],
  options: DrawOptions = {}
): DrawOutcome {
  const {
    ensureValidReach = false,
    enforceVagabondRule = true,
    pinnedFactions = {},
  } = options;

  const activePins: Record<string, FactionId> = {};
  const pinnedSet = new Set<FactionId>();
  for (const player of players) {
    const pinned = pinnedFactions[player];
    if (pinned) {
      if (pinnedSet.has(pinned)) {
        return { ok: false, reason: "duplicatePin" };
      }
      activePins[player] = pinned;
      pinnedSet.add(pinned);
    }
  }

  const pinnedList = Object.values(activePins);
  const unpinnedPlayers = players.filter((p) => !activePins[p]);
  const remainingPool = availableFactions.filter((f) => !pinnedSet.has(f));

  if (unpinnedPlayers.length > remainingPool.length) {
    return { ok: false, reason: "notEnoughFactions" };
  }

  const combos = getAllCombinations(remainingPool, unpinnedPlayers.length);
  const validCombos = combos.filter((combo) => {
    const fullCombo = [...pinnedList, ...combo];
    if (enforceVagabondRule && !satisfiesVagabondRule(fullCombo)) return false;
    if (ensureValidReach && !isValidDraw(players.length, fullCombo).valid)
      return false;
    return true;
  });

  if (validCombos.length === 0) {
    return {
      ok: false,
      reason: ensureValidReach ? "impossibleReach" : "notEnoughFactions",
    };
  }

  const chosenCombo = shuffleArray(
    validCombos[Math.floor(Math.random() * validCombos.length)]
  );
  const assignedByPlayer = new Map<string, FactionId>();
  unpinnedPlayers.forEach((player, idx) => {
    assignedByPlayer.set(player, chosenCombo[idx]);
  });
  for (const [player, factionId] of Object.entries(activePins)) {
    assignedByPlayer.set(player, factionId);
  }

  const shuffledPlayers = shuffleArray(players);
  const results: SorterResult[] = shuffledPlayers.map((player) => ({
    player,
    factionId: assignedByPlayer.get(player)!,
  }));

  return {
    ok: true,
    results,
    reachInfo: isValidDraw(
      players.length,
      results.map((r) => r.factionId)
    ),
  };
}

export function rerollPlayerFaction(
  currentResults: SorterResult[],
  playerIndex: number,
  availableFactions: FactionId[],
  enforceVagabondRule = true
): SorterResult[] {
  const used = currentResults.map((r) => r.factionId);
  const free = availableFactions.filter((f) => {
    if (used.includes(f)) return false;
    if (!enforceVagabondRule) return true;
    const candidate = currentResults.map((r, i) =>
      i === playerIndex ? f : r.factionId
    );
    return satisfiesVagabondRule(candidate);
  });

  const next = [...currentResults];
  if (free.length > 0) {
    next[playerIndex] = {
      ...next[playerIndex],
      factionId: free[Math.floor(Math.random() * free.length)],
    };
  } else if (currentResults.length > 1) {
    const others = currentResults
      .map((_, i) => i)
      .filter((i) => i !== playerIndex);
    const j = others[Math.floor(Math.random() * others.length)];
    next[playerIndex] = {
      ...next[playerIndex],
      factionId: currentResults[j].factionId,
    };
    next[j] = {
      ...next[j],
      factionId: currentResults[playerIndex].factionId,
    };
  }

  return next;
}

export function drawMatchSetup(options: {
  drawMap?: boolean;
  drawDeck?: boolean;
}): MatchSetup {
  const setup: MatchSetup = {};
  if (options.drawMap) {
    setup.map = MAPS[Math.floor(Math.random() * MAPS.length)];
  }
  if (options.drawDeck) {
    setup.deck = DECKS[Math.floor(Math.random() * DECKS.length)];
  }
  return setup;
}
