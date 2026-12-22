<p align="center">
  <img src="./docs/assets/hero-banner.jpg" alt="Glint — Interactive Web3D Playground" width="100%" />
</p>

<h1 align="center">G L I N T</h1>

<p align="center">
  <strong>Catch every glint of light in the browser.</strong><br />
  <sub>An interactive Web3D playground &amp; learning studio · lighting pipelines · live GLSL · GIS 3D</sub>
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/"><strong>Launch Live Demo ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#playground-index">Playground</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#quick-start">Quick Start</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="./README.md">简体中文</a>
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/"><img alt="Live Demo" src="https://img.shields.io/badge/demo-live-0ea5e9?style=flat-square&labelColor=13161b" /></a>
  <img alt="WebGL2 & GLSL ES 3.00" src="https://img.shields.io/badge/Web3D-WebGL2%20%7C%20GLSL%203.00-38bdf8?style=flat-square&labelColor=13161b" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.6-3178c6?style=flat-square&labelColor=13161b" />
  <a href="./LICENSE"><img alt="License MIT" src="https://img.shields.io/badge/license-MIT-34d399?style=flat-square&labelColor=13161b" /></a>
</p>

<br />

<table>
  <tr>
    <td width="33.3%" valign="top">
      <strong>🎛️ Tinker, Don't Just Read</strong><br /><br />
      No dry code dumps. Manipulate live scenes on the left, tweak parameters up top, and read concise notes alongside highlighted GLSL in a <strong>drag-resizable drawer</strong>.
    </td>
    <td width="33.3%" valign="top">
      <strong>🧭 Built Beyond WebGL2</strong><br /><br />
      Starts with LearnOpenGL Ch.5 lighting &amp; ArcGIS 3D <code>RenderNode</code> shaders — designed as a home to grow into PBR, WebGPU, Three.js, and Web3D experiments.
    </td>
    <td width="33.3%" valign="top">
      <strong>✨ Crafted for Flow</strong><br /><br />
      Dark / light themes, instant <code>EN / 中</code> switching, shareable deep links, leak-free scene lifecycles, and zero-copy Web Worker OBJ parsing.
    </td>
  </tr>
</table>

<br />

## Preview

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/preview-dark.png" alt="Glint Dark Mode" />
      <br /><sub><b>Dark Studio</b> · Built for lighting contrast &amp; shaders</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/preview-light.png" alt="Glint Light Mode" />
      <br /><sub><b>Light Studio</b> · Crisp daytime reading &amp; resizable panes</sub>
    </td>
  </tr>
</table>

---

## Learning Path

```mermaid
flowchart LR
    A["1. Blinn-Phong<br/>Halfway Specular"] --> B["2. Gamma<br/>Linear Lighting"]
    B --> C["3. Shadows<br/>Bias · PCF · Cubemap"]
    C --> D["4–5. Surface Detail<br/>Normal · Parallax · POM"]
    D --> E["6–7. HDR & Bloom<br/>Float FBO · Ping-Pong Blur"]
    E --> F["8–9. Deferred<br/>G-Buffer · Volumes · SSAO"]
    F -.-> G["ArcGIS 3D<br/>Custom RenderNode"]
```

---

## Playground Index

### 01 · Real-Time Lighting & Shading (17 Interactive Demos)

| # | Experiment | Level | Key Topics | Live |
| :---: | --- | :---: | --- | :---: |
| `5.1` | **Blinn-Phong Lighting** | Beginner | Halfway vector · specular cutoff · motion blur | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=advanced-lighting) |
| `5.2` | **Gamma Correction** | Beginner | sRGB decode · linear space · quadratic falloff | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=gamma-correction) |
| `5.2.1` | **Gamma Integration** | Beginner | Shared `MotionBlurEffect` refactor | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=gamma-correction-integration) |
| `5.3.1.1` | **Shadow Map Depth Pass** | Intermediate | Light-space ortho · depth FBO debug | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=shadow-mapping-depth) |
| `5.3.1.2` | **Shadow Mapping Base** | Intermediate | Raw depth compare · shadow acne | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=shadow-mapping-base) |
| `5.3.1.3` | **Shadow Mapping + PCF** | Intermediate | Slope-scaled bias · 3×3 PCF | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=shadow-mapping) |
| `5.3.2.1` | **Point Shadows (Cubemap)** | Advanced | 6-face depth cubemap · linear distance | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=point-shadows) |
| `5.3.2.2` | **Soft Point Shadows** | Advanced | 20-sample offset disk PCF | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=point-shadows-soft) |
| `5.4` | **Normal Mapping & TBN** | Intermediate | Tangent space · normal matrix proof diagram | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=normal-mapping) |
| `5.5.1` | **Parallax Mapping** | Intermediate | Height-map UV offset | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=parallax-mapping) |
| `5.5.2` | **Steep Parallax Mapping** | Intermediate | Adaptive multi-layer ray marching | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=steep-parallax-mapping) |
| `5.5.3` | **Parallax Occlusion Mapping** | Advanced | Interpolated intersection | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=parallax-occlusion-mapping) |
| `5.6` | **High Dynamic Range (HDR)** | Intermediate | `RGBA16F` FBO · exposure tone mapping | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=hdr) |
| `5.7` | **Bloom** | Advanced | MRT bright pass · separable ping-pong blur | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=bloom) |
| `5.8.1` | **Deferred Shading** | Advanced | G-Buffer MRT · one-click sample backpack | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=deferred-shading) |
| `5.8.2` | **Deferred Light Volumes** | Advanced | Attenuation radius culling | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=deferred-shading-volumes) |
| `5.9` | **SSAO** | Advanced | 64-sample hemisphere · dynamic `uNoiseScale` | [Open ↗](https://kyanoboi.github.io/glint/#/opengl?demo=ssao) |

### 02 · WebGIS 3D Shaders (ArcGIS Maps SDK 5.x)

Custom WebGL2 `RenderNode` effects injected directly into a global `SceneView` pipeline:

- **[RadarScan](https://kyanoboi.github.io/glint/#/arcgis)** — Screen-space depth-reconstructed radar wave draped over terrain
- **[TriangleRenderNode](https://kyanoboi.github.io/glint/#/arcgis)** — Minimal custom `RenderNode` shader entry point
- Plus **16 planned effect stubs** tracked in [ROADMAP.md](./ROADMAP.md)

<sub>Note: Online ArcGIS basemap and elevation tiles require internet access.</sub>

---

## Controls

| Input | Action |
| --- | --- |
| **Left-drag** | Orbit camera (Yaw / Pitch) |
| **`WASD` / Arrow keys** | Move through the scene |
| **Scroll wheel** | Zoom (FOV) |
| **`R`** | Reset camera to initial pose |
| **Drag drawer left border** | Resize notes / GLSL panel (double-click to reset) |
| **Header ☀️/🌙 & EN/中** | Toggle light/dark theme & language (persisted) |

---

## Under the Hood

```mermaid
flowchart TB
    UI["React Studio Shell<br/>Search · Deep Links · i18n · Theme · Resizable Drawer"] --> Scene["DemoScene Lifecycle<br/>resize() · resetCamera() · destroy()"]
    Scene --> Core["Shared Utils src/pages/OpenGL/utils/<br/>Camera · CameraEvent · Shader · MotionBlur"]
    Scene --> PP["PostProcessRenderer<br/>Ping-Pong FBO Effect Chain"]
    Scene --> Worker["ModelLoadClass + loadModel.ts<br/>Zero-Copy Web Worker OBJ Parser"]
```

- **Leak-free switching**: Every demo cancels `requestAnimationFrame`, destroys `lil-gui`, removes listeners, and mounts a fresh WebGL2 context.
- **Dynamic viewport sync**: `ResizeObserver` resizes the canvas, `gl.viewport`, offscreen FBOs, and SSAO `uNoiseScale` continuously while dragging the drawer.
- **Lean shared assets**: Deduplicated textures and 59 redundant helper files cut `5.advanced_lighting/` by **~15 MB**.

Adding your own experiment takes 3 steps — see [docs/contributing-new-demo.md](./docs/contributing-new-demo.md).

---

## Quick Start

```bash
git clone https://github.com/kyanoboi/glint.git
cd glint

pnpm install     # postinstall copies @arcgis/core assets -> public/assets
pnpm dev         # start local dev server
```

<details>
<summary><b>More scripts &amp; deployment</b></summary>

```bash
pnpm typecheck   # strict TypeScript check
pnpm lint        # ESLint
pnpm build       # typecheck + production bundle
pnpm preview     # preview dist/
```

Pushes to `main` automatically validate, build, and deploy to GitHub Pages via [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) — no `gh-pages` branch required.

</details>

---

## Acknowledgements

- Tutorial foundation: [LearnOpenGL](https://learnopengl.com/) by Joey de Vries
- Sample 3D model: *Survival Guitar Backpack* by **Berk Gedik** (see [source_attribution.txt](src/pages/OpenGL/models/backpack/source_attribution.txt))
- Built with: [gl-matrix](https://glmatrix.net/) · [lil-gui](https://lil-gui.georgealways.com/) · [Three.js `OBJLoader`](https://threejs.org/) · [@arcgis/core](https://developers.arcgis.com/javascript/)

---

<p align="center">
  If Glint helped a light equation, shadow map, or shader finally click, consider giving it a <strong>Star ⭐</strong><br />
  <a href="./LICENSE">MIT License</a> © 2026 <a href="https://github.com/kyanoboi">kyanoboi</a>
</p>
