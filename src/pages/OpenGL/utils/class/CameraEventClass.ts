import Camera, { CameraMovement } from "./CameraClass.ts";

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export default class CameraEventClass {
  camera: Camera;
  canvas: HTMLCanvasElement;
  keysPressed: Record<string, boolean> = {};

  private isDragging = false;
  private lastX = 0;
  private lastY = 0;

  private readonly onKeyDown: (event: KeyboardEvent) => void;
  private readonly onKeyUp: (event: KeyboardEvent) => void;
  private readonly onBlur: () => void;
  private readonly onPointerDown: (event: PointerEvent) => void;
  private readonly onPointerMove: (event: PointerEvent) => void;
  private readonly onPointerUp: (event: PointerEvent) => void;
  private readonly onWheel: (event: WheelEvent) => void;

  constructor(camera: Camera, canvas: HTMLCanvasElement) {
    this.camera = camera;
    this.canvas = canvas;

    this.onKeyDown = (event) => {
      if (isEditableElement(event.target)) return;
      const key = event.key.toLowerCase();
      if (key === "r" && !event.metaKey && !event.ctrlKey && !event.altKey) {
        this.camera.reset();
        return;
      }
      this.keysPressed[key] = true;
    };

    this.onKeyUp = (event) => {
      this.keysPressed[event.key.toLowerCase()] = false;
    };

    this.onBlur = () => {
      this.keysPressed = {};
      this.isDragging = false;
    };

    this.onPointerDown = (event) => {
      if (event.button !== 0) return;
      this.isDragging = true;
      this.lastX = event.clientX;
      this.lastY = event.clientY;
      this.canvas.setPointerCapture?.(event.pointerId);
      this.canvas.style.cursor = "grabbing";
    };

    this.onPointerMove = (event) => {
      if (!this.isDragging) return;
      const xoffset = event.clientX - this.lastX;
      // 屏幕坐标 Y 轴向下为正，pitch 向上抬头为正，因此需要取反
      const yoffset = this.lastY - event.clientY;
      this.lastX = event.clientX;
      this.lastY = event.clientY;
      this.camera.processMouseMovement(xoffset, yoffset);
    };

    this.onPointerUp = (event) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.canvas.releasePointerCapture?.(event.pointerId);
      this.canvas.style.cursor = "grab";
    };

    this.onWheel = (event) => {
      event.preventDefault();
      this.camera.processMouseScroll(event.deltaY);
    };

    this.initInputEvent();
  }

  initInputEvent() {
    this.canvas.style.cursor = "grab";
    document.addEventListener("keydown", this.onKeyDown);
    document.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("blur", this.onBlur);
    this.canvas.addEventListener("pointerdown", this.onPointerDown);
    this.canvas.addEventListener("pointermove", this.onPointerMove);
    this.canvas.addEventListener("pointerup", this.onPointerUp);
    this.canvas.addEventListener("pointercancel", this.onPointerUp);
    this.canvas.addEventListener("wheel", this.onWheel, { passive: false });
  }

  updateCameraPosition(deltaTime: number) {
    if (this.keysPressed["w"] || this.keysPressed["arrowup"]) {
      this.camera.processKeyboard(CameraMovement.FORWARD, deltaTime);
    }
    if (this.keysPressed["s"] || this.keysPressed["arrowdown"]) {
      this.camera.processKeyboard(CameraMovement.BACKWARD, deltaTime);
    }
    if (this.keysPressed["a"] || this.keysPressed["arrowleft"]) {
      this.camera.processKeyboard(CameraMovement.LEFT, deltaTime);
    }
    if (this.keysPressed["d"] || this.keysPressed["arrowright"]) {
      this.camera.processKeyboard(CameraMovement.RIGHT, deltaTime);
    }
  }

  destroy() {
    document.removeEventListener("keydown", this.onKeyDown);
    document.removeEventListener("keyup", this.onKeyUp);
    window.removeEventListener("blur", this.onBlur);
    this.canvas.removeEventListener("pointerdown", this.onPointerDown);
    this.canvas.removeEventListener("pointermove", this.onPointerMove);
    this.canvas.removeEventListener("pointerup", this.onPointerUp);
    this.canvas.removeEventListener("pointercancel", this.onPointerUp);
    this.canvas.removeEventListener("wheel", this.onWheel);
    this.canvas.style.cursor = "";
    this.keysPressed = {};
    this.isDragging = false;
  }
}
