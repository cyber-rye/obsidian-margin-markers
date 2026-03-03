import { Plugin } from "obsidian";
import { marginGutter } from "./src/gutter";

export default class MarginMarkersPlugin extends Plugin {
  async onload() {
    this.registerEditorExtension(marginGutter);
  }

  onunload() {}
}
