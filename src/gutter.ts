import { gutter, GutterMarker } from "@codemirror/view";
import { Extension, RangeSetBuilder } from "@codemirror/state";
// Verify foldedRanges is accessible — will be used in Phase 2
import { foldedRanges } from "@codemirror/language";

class DotMarker extends GutterMarker {
  toDOM(): Text {
    return document.createTextNode("•");
  }
}

const dotMarker = new DotMarker();

export const marginGutter: Extension = gutter({
  class: "cm-margin-markers-gutter",
  markers(view) {
    const builder = new RangeSetBuilder<GutterMarker>();
    // Phase 1: hardcode a dot on line 1
    if (view.state.doc.lines >= 1) {
      const line = view.state.doc.line(1);
      builder.add(line.from, line.from, dotMarker);
    }
    // Phase 1 verification: confirm foldedRanges is callable
    const _folded = foldedRanges(view.state);
    return builder.finish();
  },
  initialSpacer: () => dotMarker,
});
