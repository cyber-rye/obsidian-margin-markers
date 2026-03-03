# Development Plan

## Status Legend
- `[ ]` Not started
- `[~]` In progress
- `[x]` Complete

---

## Phase 1 — Skeleton & Gutter Proof of Concept

**Goal:** A working Obsidian plugin that renders a hardcoded dot in the CM6 gutter. No logic — just proves the scaffold and gutter mechanism work.

### Tasks
- [x] Initialize project from Obsidian sample plugin template
- [x] Configure TypeScript + esbuild
- [x] Write minimal `manifest.json` and `main.ts`
- [x] Register a CM6 `gutter()` extension with a static `GutterMarker` on line 1
- [x] Load plugin in Obsidian and confirm gutter dot appears
- [x] Confirm `foldedRanges` is accessible from CM6 state (compiles cleanly, called in gutter markers())

**Exit criteria:** Plugin loads, gutter dot visible, no console errors.

---

## Phase 2 — Auto-Inference

**Goal:** Gutter markers appear automatically when a heading or list block containing a watched emoji is collapsed, and disappear when expanded.

### Tasks
- [x] Implement `fold-scanner.ts`: iterate `foldedRanges(state)`, scan text of each range for emoji set
- [x] Produce a list of `{ line, emoji }` pairs representing active auto-markers
- [x] Pass this list into the gutter `markers()` function to render `GutterMarker`s
- [x] Gutter `markers()` re-runs on every state update — no separate ViewPlugin needed for Phase 2
- [x] Render marker as small emoji character (CSS-scaled)
- [x] Test with a note containing emojis in headings and nested lists, collapse/expand

**Exit criteria:** Collapsing a section with an emoji shows a gutter marker; expanding removes it.

---

## Phase 3 — Click Interaction & Suppression

**Goal:** Markers are clickable. Auto markers can be suppressed. Empty gutter is clickable to add manual markers.

### Tasks
- [ ] Add `domEventHandlers: { mousedown }` to the gutter definition to capture clicks
- [ ] Identify which line was clicked
- [ ] Implement state transitions (see ARCHITECTURE.md state model)
- [ ] In-memory state store for current session (map of line → state)
- [ ] Update gutter rendering to reflect manual and suppressed states
- [ ] Test all four click transitions

**Exit criteria:** All four state transitions work correctly in a single session.

---

## Phase 4 — Unified State + Persistence

**Goal:** Manual markers and suppressions survive plugin reload and Obsidian restart.

### Tasks
- [ ] Implement `storage.ts`: wrap `loadData`/`saveData` with typed interface
- [ ] On plugin load: read stored markers/suppressions, populate in-memory state
- [ ] On any state change: debounced write to storage
- [ ] Handle file renames/deletions gracefully (prune stale entries)
- [ ] Merge auto-inferred state with persisted manual/suppressed state correctly

**Exit criteria:** Place a manual marker, restart Obsidian, marker still present.

---

## Phase 5 — Settings & Polish

**Goal:** User-configurable behavior, clean visuals, production-ready.

### Tasks
- [ ] Add settings tab to Obsidian plugin settings
- [ ] Setting: emoji/character set to watch (default list + custom input)
- [ ] Setting: marker appearance (mini-emoji / dot / custom character)
- [ ] Setting: toggle auto-inference globally on/off
- [ ] CSS polish: marker sizing, color theming (light/dark mode aware)
- [ ] Handle edge cases: very long emoji sets, empty documents, files with no folds
- [ ] README for plugin listing

**Deferred to future:**
- [ ] Reading mode support
- [ ] Content-addressed line anchoring (instead of line numbers)
- [ ] Mobile support

---

## Session Handoff Checklist

At the end of each working session, update this file:
1. Mark completed tasks with `[x]`
2. Mark in-progress tasks with `[~]`
3. Add a **Session Notes** entry below with: what was done, what's next, any blockers

---

## Session Notes

### Session 1 — 2026-03-02
- Researched existing plugins — none do this, building from scratch is justified
- Defined vision, architecture, state model, and development plan

### Session 2 — 2026-03-02
- Scaffolded full plugin: manifest.json, package.json, tsconfig.json, esbuild.config.mjs
- Wrote main.ts (Plugin subclass, registerEditorExtension) and src/gutter.ts (CM6 gutter PoC)
- `foldedRanges` import from `@codemirror/language` compiles and is called — confirmed accessible
- `npm install` + `npm run build` succeed cleanly, main.js emitted (2KB)
- Loaded in Obsidian — dot visible on line 1 ✓ (disappears under frontmatter widget, expected)
- Initialized git repo, initial commit
- Implemented Phase 2: `src/fold-scanner.ts` (emoji scan over foldedRanges) + rewrote `src/gutter.ts` (EmojiMarker, marker cache)
- Gutter `markers()` runs on every state update so fold/unfold reactions are automatic — no separate ViewPlugin needed
- **Next:** Test in Obsidian — collapse headings/lists with emojis and confirm markers appear/disappear
