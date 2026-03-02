# Architecture

## Plugin Identity

- **Plugin ID:** `margin-markers`
- **Display name:** Margin Markers
- **Entry point:** `main.ts` → compiles to `main.js`
- **Manifest:** `manifest.json`

---

## Editor Target

Obsidian uses **CodeMirror 6 (CM6)** for both Source mode and Live Preview. Reading mode uses a separate DOM renderer and is out of scope initially.

Live Preview is the primary target. It is a CM6 editor with markdown syntax rendering layered on top via `ViewPlugin` and `Decoration` extensions.

---

## Gutter Implementation

CM6 has a first-class **gutter API**:
- `gutter({ ... })` — defines a gutter column
- `GutterMarker` — a DOM element attached to a specific line
- Gutters are registered as CM6 extensions and added to the editor via Obsidian's `registerEditorExtension()`

Each marker in the gutter is a `GutterMarker` subclass that renders its DOM element (an emoji, dot, or icon) at a specific document position.

---

## Fold State Detection

CM6 exposes fold state via the `@codemirror/language` package:
- `foldedRanges(state)` — returns a `RangeSet` of currently folded ranges
- For each folded range, inspect `state.doc.sliceString(from, to)` to scan for emojis

This is read in a `ViewPlugin` or as part of gutter `markers()` computation on each editor state update.

---

## State Model

Every line/fold-start position has one of four states:

```
"auto"       — emoji detected inside a currently-collapsed block → show inferred marker
"manual"     — user explicitly placed a marker here              → always show
"suppressed" — user clicked to dismiss an auto marker            → show nothing
"none"       — default                                           → show nothing
```

### Click Transitions

```
auto       → suppressed   (click dismisses inferred marker)
none       → manual       (click on empty gutter adds marker)
manual     → none         (click removes manual marker)
suppressed → manual       (click re-enables as a permanent marker)
```

---

## Data Storage

Manual markers and suppressions are stored in the plugin's own data store:

```json
{
  "daily notes/2024-03-01.md": {
    "manual": [42, 87],
    "suppressed": [15]
  }
}
```

Keys are vault-relative file paths. Values are line numbers (1-indexed).

**Tradeoff acknowledged:** Line numbers are fragile under heavy editing. For daily notes (append-heavy, rarely restructured), this is acceptable. A future improvement could use content-addressed anchoring.

Storage is accessed via Obsidian's `Plugin.loadData()` / `Plugin.saveData()`.

---

## Emoji Detection

A configurable set of Unicode emoji ranges/characters is scanned against the text content of each folded range. Default set covers common attention emojis (⚠️ 🔴 🟡 ⭐ 📌 🚩 etc.) and is user-extensible via settings.

Detection is pure string scan — no regex complexity needed for MVP. Re-run on every fold state change.

---

## File Structure (target)

```
obsidian-margin-markers/
├── manifest.json          # Obsidian plugin manifest
├── package.json           # Node/npm config
├── tsconfig.json          # TypeScript config
├── esbuild.config.mjs     # Build script (standard Obsidian template)
├── main.ts                # Plugin entry point
├── src/
│   ├── gutter.ts          # CM6 gutter extension definition
│   ├── fold-scanner.ts    # Fold range detection + emoji scan
│   ├── marker-state.ts    # State model + transitions
│   ├── storage.ts         # Persistence (loadData/saveData wrapper)
│   └── settings.ts        # Settings tab + defaults
└── styles.css             # Gutter marker visual styles
```

---

## Key Obsidian API Surface

```typescript
// Register CM6 extension with the editor
this.registerEditorExtension(myExtension)

// Access plugin data store
await this.loadData()   // → object
await this.saveData(obj)

// Settings tab
this.addSettingTab(new MySettingTab(this.app, this))
```

---

## Known Constraints

- `foldedRanges` may not be available in all CM6 build configurations — verify during Phase 1
- Gutter click events require careful event delegation in CM6 (use `domEventHandlers` on the gutter)
- Live Preview re-renders aggressively; gutter marker computation must be cheap (no async, no file I/O)
