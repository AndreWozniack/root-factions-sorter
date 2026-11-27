# Root Workshop Assets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Download curated official/community Root assets from `therootdatabase.com/workshop/` into `public/` and integrate them across the entire Root Companion UI.

**Architecture:** Store all downloaded/optimized assets locally under `public/assets/` (and update `public/factions/` if *Faction Head Icons* improve on existing icons), expose centralized asset paths via `app/models/assets.ts`, update all React view components (`Header`, `PlayerInput`, `FactionSelector`, `DrawOptions`, `ShuffleButton`, `Countdown`, `Results`, `History`, `FactionReference`), and update `public/sw.js` to pre-cache the new assets.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4, Vitest, Python/curl/sips (or sharp/cwebp) for downloading and optimizing Google Drive assets.

**Spec:** `docs/superpowers/specs/2026-11-27-root-workshop-assets-design.md`

## Global Constraints

- All assets must be stored locally in `public/` with zero runtime external URL dependencies.
- Keep existing draw logic, reach calculation, expansion presets, and translations intact.
- Maintain WCAG contrast, `alt` attributes, `aria-label`s, and `focus-visible` styles.
- Preserve existing `npm test`, `npm run lint`, and `npm run build` passing state.

## Review Focus

- Missing or broken image paths (`404`) in `public/assets/` or `public/factions/` when referenced by `app/models/assets.ts` or `app/models/factions.ts`.
- Oversized PNGs inflating mobile load or PWA cache — optimize/resize large PNGs to web-friendly `.webp`/`.png`.
- Visual contrast or layout overflow on narrow mobile screens (320px–375px) when adding icons to `Header`, `ShuffleButton`, `Results`, and `FactionSelector`.
- `public/sw.js` `APP_SHELL` referencing stale or non-existent paths, causing `cache.addAll` to reject during service worker install.
- Screen reader / accessibility regressions from decorative images missing `alt=""` or logo missing accessible heading text.

---

### Task 1: Download and Organize Workshop Assets

**Files:**
- Create: `public/assets/root-logo.webp` (or `.png`)
- Create: `public/assets/draw-icon.webp`
- Create: `public/assets/vp-laurel.webp`
- Create: `public/assets/meeple.webp`
- Create: `public/assets/suits/{fox,bird,rabbit,mouse}.webp`
- Create: `public/assets/card-back.webp`
- Update (if better/consistent): `public/factions/*.webp` from *Faction Head Icons*
- Create: `app/models/assets.ts`
- Test: `app/models/assets.test.ts`

**Interfaces:**
- Produces: `ROOT_ASSETS` constant in `app/models/assets.ts` mapping semantic keys (`logo`, `drawIcon`, `vpLaurel`, `meeple`, `cardBack`, `suits: { fox, bird, rabbit, mouse }`, `maps`, `decks`) to `/assets/...` paths.

- [ ] **Step 1: Download packs from the Workshop Google Drive links**

Download *Root Logo* (`/resources/27/`), *Draw Icon* (`/resources/11/`), *Faction Head Icons* (`/resources/48/`), *VP Laurels* (`/resources/17/`), *Generic Meeples* (`/resources/13/`), *Fox/Bird/Rabbit/Mouse Icons* (`/resources/14/`, `/15/`, `/18/`, `/21/`), and *Card Backs* (`/resources/10/`) into a temporary folder, inspect the files, select the cleanest variant for each slot, and convert/resize to lightweight `.webp`/`.png` under `public/assets/`.

- [ ] **Step 2: Write the failing test in `app/models/assets.test.ts`**

Verify every path exported in `ROOT_ASSETS` (and `FACTIONS` images) exists on disk under `public/`.

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run app/models/assets.test.ts`
Expected: FAIL because `app/models/assets.ts` does not exist yet.

- [ ] **Step 4: Create `app/models/assets.ts`**

Export `ROOT_ASSETS` with exact `/assets/...` paths for all downloaded assets.

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run app/models/assets.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add public/assets public/factions app/models/assets.ts app/models/assets.test.ts
git commit -m "feat: download and register Root Workshop assets"
```

---

### Task 2: Integrate Assets into Core UI (`Header`, `PlayerInput`, `FactionSelector`, `DrawOptions`, `ShuffleButton`)

**Files:**
- Modify: `app/components/Header.tsx`
- Modify: `app/components/PlayerInput.tsx`
- Modify: `app/components/FactionSelector.tsx`
- Modify: `app/components/DrawOptions.tsx`
- Modify: `app/components/ShuffleButton.tsx`

**Interfaces:**
- Consumes: `ROOT_ASSETS` from `app/models/assets.ts`

- [ ] **Step 1: Update `Header.tsx`**

Render `ROOT_ASSETS.logo` as the centerpiece banner/logo with accessible `<h1>` text (kept visually integrated or `sr-only` alongside the app subtitle).

- [ ] **Step 2: Update `PlayerInput.tsx`**

Add `ROOT_ASSETS.meeple` icon next to the players heading/counter.

- [ ] **Step 3: Update `FactionSelector.tsx`**

Add `ROOT_ASSETS.vpLaurel` behind/beside the Reach badge on each faction row, and suit/expansion accents where clean.

- [ ] **Step 4: Update `DrawOptions.tsx` and `ShuffleButton.tsx`**

Add suit/card icons to `DrawOptions` items and `ROOT_ASSETS.drawIcon` to `ShuffleButton`.

- [ ] **Step 5: Verify lint and tests**

Run: `npm test && npm run lint`
Expected: PASS with 0 errors.

- [ ] **Step 6: Commit**

```bash
git add app/components/Header.tsx app/components/PlayerInput.tsx app/components/FactionSelector.tsx app/components/DrawOptions.tsx app/components/ShuffleButton.tsx
git commit -m "feat: integrate Root assets into setup and draw controls"
```

---

### Task 3: Integrate Assets into Results, Countdown, History, Reference & Service Worker

**Files:**
- Modify: `app/components/Countdown.tsx`
- Modify: `app/components/Results.tsx`
- Modify: `app/components/History.tsx`
- Modify: `app/components/FactionReference.tsx`
- Modify: `public/sw.js`

**Interfaces:**
- Consumes: `ROOT_ASSETS` from `app/models/assets.ts`

- [ ] **Step 1: Update `Results.tsx` and `Countdown.tsx`**

Add `ROOT_ASSETS.vpLaurel` to the Reach stamp in `Results.tsx`, add suit/card-back icons to the Map and Deck badges, and add a subtle suit/draw emblem to `Countdown.tsx`.

- [ ] **Step 2: Update `History.tsx` and `FactionReference.tsx`**

Add `ROOT_ASSETS.vpLaurel` to Reach values in `FactionReference.tsx` and a compact emblem to `History.tsx`.

- [ ] **Step 3: Update `public/sw.js`**

Bump `CACHE_NAME` to `"root-sorter-v2"` and include the new `/assets/...` paths in `APP_SHELL`.

- [ ] **Step 4: Run full verification**

Run: `npm test && npm run lint && npm run build`
Expected: All tests pass, lint clean, Next.js production build succeeds.

- [ ] **Step 5: Commit**

```bash
git add app/components/Countdown.tsx app/components/Results.tsx app/components/History.tsx app/components/FactionReference.tsx public/sw.js
git commit -m "feat: integrate Root assets into results, reference, and SW cache"
```
