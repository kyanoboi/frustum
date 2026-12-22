import GUI from "lil-gui";
import type { DemoOptions } from "./types";

export function createDemoGUI(options?: DemoOptions): GUI {
  const title = options?.lang === "en" ? "Parameters" : "参数调节";
  const gui = new GUI({
    container: options?.guiContainer,
    title,
    width: 248,
  });
  return gui;
}
