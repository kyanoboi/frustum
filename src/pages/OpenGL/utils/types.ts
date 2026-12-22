export interface DemoOptions {
  /** Optional DOM element inside the viewport to mount lil-gui into */
  guiContainer?: HTMLElement;
  /** Optional language for control labels */
  lang?: "zh" | "en";
}

export interface DemoScene {
  destroy(): void;
  resize?(): void;
  resetCamera?(): void;
}

export type DemoConstructor = new (
  canvas: HTMLCanvasElement,
  options?: DemoOptions,
) => DemoScene;
