# Obsidian Margin Markers

## Vision

A plugin that places visual markers in the gutter/margin of Obsidian notes — analogous to breakpoints in a code editor — so that collapsed headings and bullet blocks can still signal their internal importance without being expanded.

## Motivation

The user relies heavily on emojis as visual attention signals inside daily notes, organized into collapsible headings and nested bullet blocks. When those blocks are collapsed to reduce visual noise, the signal is lost. This plugin restores it by showing a small indicator in the gutter at the fold point.

## Core User Story

> As a user with collapsed sections in my daily notes, I want to see a small marker in the margin at each fold point that contains an emoji I care about, so I know something needs my attention without having to expand every section.

---

## Features

### Automatic Inference (Phase 2)
- Scans document for a configurable set of emoji characters
- When a heading or bullet block containing one of those emojis is **collapsed**, a gutter marker appears at the fold line
- Marker visually echoes the emoji (mini copy or themed dot)
- Marker disappears when the block is expanded

### Manual Markers (Phase 3)
- Clicking empty gutter space places a persistent manual marker
- Manual markers are independent of fold state — always visible

### Interaction & Suppression (Phase 3)
- Clicking an **auto-inferred** marker suppresses it (hidden until re-enabled)
- Clicking a **suppressed** auto marker re-enables it (or promotes to manual)
- Clicking a **manual** marker removes it

### Persistence (Phase 4)
- Manual placements and suppressions survive session restarts
- Stored in plugin's own data file (not in note frontmatter)

### Settings (Phase 5)
- Configurable emoji/character set to watch for
- Marker appearance options (mini-emoji, dot, custom symbol)
- Toggle auto-inference on/off globally

---

## Scope Boundaries

**In scope:**
- Live Preview mode (primary target)
- Daily notes and long-form notes with collapsible structure
- Heading-level folds and list-block folds

**Deferred (not in scope for initial build):**
- Reading mode support
- Mobile
- Syncing markers across devices

---

## Target Environment

- Obsidian with Live Preview enabled
- CodeMirror 6 editor (Obsidian's current editor engine)
- TypeScript plugin with standard Obsidian plugin API
