import { EditorState } from "@codemirror/state";
import { foldedRanges } from "@codemirror/language";

export const DEFAULT_EMOJIS = [
  "⭐",
  // Colored circles in Unicode order (U+26AA–U+1F7E4)
  "⚪", "⚫", "🔴", "🔵", "🟠", "🟡", "🟢", "🟣", "🟤",
  // Other attention signals
  "⚠️", "❗", "❓", "✅", "🚩", "📌", "💡", "🔥", "🎯", "💬", "📝",
];

export interface FoldMarker {
  lineFrom: number; // document position of the start of the fold's line
  emoji: string;    // first matched emoji from the folded text
}

export function scanFolds(
  state: EditorState,
  emojis: string[] = DEFAULT_EMOJIS
): FoldMarker[] {
  const results: FoldMarker[] = [];
  const cursor = foldedRanges(state).iter();

  while (cursor.value !== null) {
    const { from, to } = cursor;
    const text = state.doc.sliceString(from, to);

    for (const emoji of emojis) {
      if (text.includes(emoji)) {
        // The fold starts at `from`, which is at or near end of the heading
        // line. lineAt(from).from gives us the start of that heading line.
        const line = state.doc.lineAt(from);
        results.push({ lineFrom: line.from, emoji });
        break; // one marker per fold, first matched emoji wins
      }
    }

    cursor.next();
  }

  return results;
}
