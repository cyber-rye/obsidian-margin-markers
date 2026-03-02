import { gutter, GutterMarker, EditorView } from "@codemirror/view";
import { Extension, RangeSetBuilder } from "@codemirror/state";
import { scanFolds, DEFAULT_EMOJIS } from "./fold-scanner";

class EmojiMarker extends GutterMarker {
  constructor(readonly emoji: string) {
    super();
  }

  toDOM(_view: EditorView): HTMLElement {
    const el = document.createElement("span");
    el.textContent = this.emoji;
    el.className = "mm-marker-auto";
    return el;
  }

  eq(other: GutterMarker): boolean {
    return other instanceof EmojiMarker && other.emoji === this.emoji;
  }
}

// Reuse marker instances for the same emoji to avoid unnecessary DOM churn.
const markerCache = new Map<string, EmojiMarker>();
function getMarker(emoji: string): EmojiMarker {
  let m = markerCache.get(emoji);
  if (!m) {
    m = new EmojiMarker(emoji);
    markerCache.set(emoji, m);
  }
  return m;
}

const spacer = new EmojiMarker("●");

export const marginGutter: Extension = gutter({
  class: "cm-margin-markers-gutter",
  markers(view) {
    const builder = new RangeSetBuilder<GutterMarker>();
    const foldMarkers = scanFolds(view.state, DEFAULT_EMOJIS);

    // RangeSetBuilder requires ascending order; foldedRanges iterates left-to-right
    // so results should already be sorted, but sort defensively.
    foldMarkers.sort((a, b) => a.lineFrom - b.lineFrom);

    for (const { lineFrom, emoji } of foldMarkers) {
      builder.add(lineFrom, lineFrom, getMarker(emoji));
    }

    return builder.finish();
  },
  initialSpacer: () => spacer,
});
