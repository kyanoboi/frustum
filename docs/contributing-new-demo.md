# 新增一个 WebGL2 课程案例指南 / Adding a New WebGL2 Demo

本仓库已经把相机、输入、Shader 编译、后处理与 GUI 挂载抽离到了 `src/pages/OpenGL/utils/`。新增课程时只需遵循以下 3 步。  
This repository extracts camera, input, shader compilation, post-processing, and GUI mounting into `src/pages/OpenGL/utils/`. Follow these 3 steps to add a new demo.

---

## 1. 创建课程目录 / Create the Lesson Folder

在 `src/pages/OpenGL/` 下创建目录（例如 `6.pbr/1.1.lighting/`），包含：

```text
6.pbr/1.1.lighting/
├── index.ts          # 实现 DemoScene 接口的演示类
└── shader/
    └── pbr.ts        # 导出 default { vs, fs }
```

### 最小模板 / Minimal Template

```ts
import type GUI from "lil-gui";
import { mat4, vec3 } from "gl-matrix";
import {
  checkWebGL2Support,
  createDemoGUI,
  getProjection,
  syncCanvasSize,
  type DemoOptions,
  type DemoScene,
} from "@/pages/OpenGL/utils";
import { Camera, CameraEventClass, ShaderClass } from "@/pages/OpenGL/utils/class";
import shaderPbr from "./shader/pbr";

export default class PbrLightingDemo implements DemoScene {
  private canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext | null;
  private shader: ShaderClass;
  private camera: Camera;
  private cameraEvent: CameraEventClass;
  private gui: GUI;
  private rafId: number | null = null;
  private isDestroyed = false;

  exposure = 1.0;

  constructor(canvas: HTMLCanvasElement, options?: DemoOptions) {
    this.canvas = canvas;
    this.gl = canvas.getContext("webgl2");
    checkWebGL2Support(this.gl);

    syncCanvasSize(canvas, this.gl);
    this.shader = new ShaderClass(this.gl, shaderPbr);
    this.camera = new Camera(vec3.fromValues(0, 0, 5));
    this.cameraEvent = new CameraEventClass(this.camera, canvas);

    this.gui = createDemoGUI(options);
    this.gui
      .add(this, "exposure", 0.1, 4.0)
      .name(options?.lang === "en" ? "Exposure" : "曝光");

    this.loop(0);
  }

  private loop(time: number) {
    if (this.isDestroyed || !this.gl) return;
    const gl = this.gl;

    gl.clearColor(0.06, 0.07, 0.09, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    this.shader.use();
    const view = this.camera.getViewMatrix();
    const projection = getProjection({ gl, camera: this.camera });
    this.shader.setMat4("view", view);
    this.shader.setMat4("projection", projection);
    this.shader.setMat4("model", mat4.create());
    this.shader.setFloat("exposure", this.exposure);
    void time;

    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  resize() {
    syncCanvasSize(this.canvas, this.gl);
  }

  resetCamera() {
    this.camera.reset();
  }

  destroy() {
    this.isDestroyed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.cameraEvent.destroy();
    this.gui.destroy();
    this.shader.dispose();
  }
}
```

> **重要 / Important**：不要再拷贝 `CameraClass` / `CameraEventClass` / `ShaderClass` / `MotionBlurEffect` 或 `wood.png` 到新目录中，统一从 `@/pages/OpenGL/utils` 与 `@/pages/OpenGL/assets/textures` 引用。

---

## 2. 注册到课程配置 / Register in `src/pages/OpenGL/config.ts`

在 `LESSONS` 数组中添加一条元数据对象（包含 `key`、`code`、`groupId`、`groupLabel`、`title`、`subtitle`、`difficulty`、`summary`、`keyPoints`、`pipeline`、`referenceUrl`、`sourcePath`、`Demo` 与 `shaders`）。

注册完成后，**左侧目录、搜索、URL 深链（`#/lighting?demo=<key>`）、右侧原理笔记与 GLSL 源码查看器**都会自动生效。

---

## 3. 验证 / Verify

```bash
pnpm typecheck
pnpm lint
pnpm build
```
