import { Plugin } from "obsidian";
import { marginGutter } from "./src/gutter";

export default class MarginMarkersPlugin extends Plugin {
  async onload() {
    this.registerEditorExtension(marginGutter);
    console.log("Margin Markers: loaded");
  }

  async onunload() {
    console.log("Margin Markers: unloaded");
  }
}
