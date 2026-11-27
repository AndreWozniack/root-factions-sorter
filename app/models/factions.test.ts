import { describe, it, expect } from "vitest";
import {
  FACTIONS,
  EXPANSION_PRESETS,
  MAPS,
  DECKS,
  MAP_IMAGES,
  DECK_IMAGES,
  calculateTotalReach,
  isValidDraw,
  drawFactions,
  rerollPlayerFaction,
  drawMatchSetup,
  type FactionId,
} from "./factions";

describe("calculateTotalReach", () => {
  it("sums reach of given faction IDs", () => {
    expect(calculateTotalReach(["marquise", "eyrie", "alliance"])).toBe(20);
  });

  it("returns 0 for empty list", () => {
    expect(calculateTotalReach([])).toBe(0);
  });
});

describe("isValidDraw", () => {
  it("validates 4-player draw meeting minimum reach (21)", () => {
    const res = isValidDraw(4, ["marquise", "eyrie", "riverfolk", "cult"]);
    expect(res).toEqual({ valid: true, totalReach: 24, minReach: 21 });
  });

  it("invalidates 4-player draw below minimum reach", () => {
    const res = isValidDraw(4, ["alliance", "corvid", "cult", "vagabond2"]);
    expect(res).toEqual({ valid: false, totalReach: 10, minReach: 21 });
  });

  it("invalidates unsupported player counts (> 6 or < 2)", () => {
    const allIds = FACTIONS.map((f) => f.id);
    expect(isValidDraw(7, allIds.slice(0, 7)).valid).toBe(false);
    expect(isValidDraw(1, ["marquise"]).valid).toBe(false);
  });
});

describe("EXPANSION_PRESETS", () => {
  it("includes all 14 factions across the five expansions", () => {
    const combined = EXPANSION_PRESETS.flatMap((p) => p.factions);
    expect(new Set(combined).size).toBe(FACTIONS.length);
    expect(FACTIONS).toHaveLength(14);
  });

  it("includes Homeland Expansion factions", () => {
    const homeland = EXPANSION_PRESETS.find((p) => p.id === "homeland");
    expect(homeland?.factions).toEqual(["lilypad", "twilight", "knaves"]);
  });

  it("assigns a local webp image path to every faction", () => {
    for (const faction of FACTIONS) {
      expect(faction.image).toMatch(/^\/factions\/[a-z]+\.webp$/);
    }
  });
});

describe("drawFactions", () => {
  it("guarantees valid reach when ensureValidReach is true", () => {
    const players = ["A", "B", "C", "D"];
    const pool: FactionId[] = [
      "marquise",
      "eyrie",
      "riverfolk",
      "alliance",
      "corvid",
      "cult",
    ];

    for (let i = 0; i < 20; i++) {
      const outcome = drawFactions(players, pool, {
        ensureValidReach: true,
        enforceVagabondRule: true,
      });
      expect(outcome.ok).toBe(true);
      if (outcome.ok) {
        expect(outcome.results).toHaveLength(4);
        expect(outcome.reachInfo.valid).toBe(true);
      }
    }
  });

  it("returns impossibleReach when selected factions cannot meet min reach", () => {
    const players = ["A", "B", "C", "D"];
    const lowReachPool: FactionId[] = [
      "alliance",
      "corvid",
      "cult",
      "vagabond2",
      "riverfolk",
    ];
    const outcome = drawFactions(players, lowReachPool, {
      ensureValidReach: true,
      enforceVagabondRule: true,
    });
    expect(outcome).toEqual({ ok: false, reason: "impossibleReach" });
  });

  it("never draws vagabond2 without vagabond1 when enforceVagabondRule is true", () => {
    const players = ["A", "B"];
    const pool: FactionId[] = ["marquise", "eyrie", "vagabond2"];

    for (let i = 0; i < 20; i++) {
      const outcome = drawFactions(players, pool, {
        ensureValidReach: false,
        enforceVagabondRule: true,
      });
      expect(outcome.ok).toBe(true);
      if (outcome.ok) {
        const drawn = outcome.results.map((r) => r.factionId);
        if (drawn.includes("vagabond2")) {
          expect(drawn).toContain("vagabond1");
        }
      }
    }
  });
});

describe("rerollPlayerFaction", () => {
  it("picks a free faction when available and respects vagabond rule", () => {
    const current = [
      { player: "A", factionId: "marquise" as FactionId },
      { player: "B", factionId: "eyrie" as FactionId },
    ];
    const pool: FactionId[] = ["marquise", "eyrie", "riverfolk", "vagabond2"];
    for (let i = 0; i < 15; i++) {
      const next = rerollPlayerFaction(current, 1, pool, true);
      expect(next[1].factionId).toBe("riverfolk");
    }
  });
});

describe("drawMatchSetup", () => {
  it("draws a valid map and deck when enabled", () => {
    const setup = drawMatchSetup({ drawMap: true, drawDeck: true });
    expect(MAPS).toContain(setup.map);
    expect(DECKS).toContain(setup.deck);
  });

  it("returns undefined for disabled options", () => {
    const setup = drawMatchSetup({ drawMap: false, drawDeck: false });
    expect(setup).toEqual({});
  });

  it("maps every map and deck to a local webp image", () => {
    for (const m of MAPS) {
      expect(MAP_IMAGES[m]).toMatch(/^\/maps\/[a-z]+\.webp$/);
    }
    for (const d of DECKS) {
      expect(DECK_IMAGES[d]).toMatch(/^\/decks\/[a-z]+\.webp$/);
    }
  });
});

describe("pinnedFactions", () => {
  it("assigns pinned faction to the target player and draws others from remaining pool", () => {
    const players = ["Alice", "Bob", "Carol"];
    const pool: FactionId[] = ["marquise", "eyrie", "alliance", "cult"];
    for (let i = 0; i < 15; i++) {
      const outcome = drawFactions(players, pool, {
        ensureValidReach: true,
        enforceVagabondRule: true,
        pinnedFactions: { Bob: "cult" },
      });
      expect(outcome.ok).toBe(true);
      if (outcome.ok) {
        const bob = outcome.results.find((r) => r.player === "Bob");
        expect(bob?.factionId).toBe("cult");
        expect(outcome.reachInfo.valid).toBe(true);
      }
    }
  });

  it("returns duplicatePin if two players pin the same faction", () => {
    const outcome = drawFactions(["Alice", "Bob"], ["marquise", "eyrie"], {
      pinnedFactions: { Alice: "marquise", Bob: "marquise" },
    });
    expect(outcome).toEqual({ ok: false, reason: "duplicatePin" });
  });
});
