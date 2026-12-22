# WebGL2 Lighting Lab

[简体中文](./README.md) | **English**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-38bdf8?style=flat-square)](https://kyanoboi.github.io/react-vite-webgl/)
[![WebGL2](https://img.shields.io/badge/WebGL2-GLSL%20ES%203.00-0f172a?style=flat-square)](https://www.khronos.org/webgl/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?style=flat-square)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-34d399?style=flat-square)](./LICENSE)

An interactive **WebGL2 / GLSL ES 3.00** learning lab built with **React 18 + TypeScript + Vite 6**. It implements all **17 demos from LearnOpenGL Chapter 5 (Advanced Lighting)**, plus **ArcGIS Maps SDK for JavaScript 5.x** custom `RenderNode` shader experiments.

Every lesson features **Chinese/English bilingual switching**, **live `lil-gui` parameter controls**, **structured study notes & render pipeline breakdowns**, and a **side-by-side GLSL shader viewer with syntax highlighting and copy support**.

> Live preview: <https://kyanoboi.github.io/react-vite-webgl/>

---

## Highlights

- **17 progressive WebGL2 lessons**: Blinn-Phong, gamma correction, shadow mapping, soft point shadows, normal mapping, parallax/steep/occlusion mapping, HDR, Bloom, deferred shading (G-Buffer & light volumes), and SSAO.
- **Built-in Study Drawer**: Read key equations, pipeline passes, an included inverse-transpose normal matrix proof diagram (`4. Normal Mapping`), and inspect Vertex/Fragment shaders live while tweaking parameters.
- **Bilingual (`zh / EN`)**: Instant header toggle covering navigation, lesson catalog, study notes, controls hints, and supported parameter labels.
- **Clean Architecture for Learners**:
  - Unified [`DemoScene`](src/pages/OpenGL/utils/types.ts) lifecycle: switching lessons cancels `requestAnimationFrame`, destroys `lil-gui`, removes listeners, and disposes GPU resources cleanly.
  - [`CameraEventClass`](src/pages/OpenGL/utils/class/CameraEventClass.ts): left-drag orbit, `WASD`/Arrow movement, wheel zoom, `R` to reset camera, plus `ResizeObserver`-driven viewport sizing.
  - [`ModelLoadClass`](src/pages/OpenGL/utils/class/ModelLoadClass.ts) + [`loadModel.ts`](src/pages/OpenGL/utils/work/loadModel.ts): **zero-copy Web Worker OBJ parser** with one-click built-in backpack loading and custom `.obj` upload.
  - [`PostProcessRenderer`](src/pages/OpenGL/utils/postprocess/PostProcessRenderer.ts): ping-pong FBO post-processing pipeline.
  - Shareable URL deep links (`#/opengl?demo=bloom`).

---

## Lesson Catalog

### OpenGL / WebGL2 (LearnOpenGL Ch.5: Advanced Lighting)

| # | Lesson | Level | Key Topics | Live |
| --- | --- | --- | --- | --- |
| 5.1 | Blinn-Phong Lighting | Beginner | Halfway vector, specular cutoff, motion blur FBO | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=advanced-lighting) |
| 5.2 | Gamma Correction | Beginner | sRGB decode, linear lighting, quadratic attenuation | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=gamma-correction) |
| 5.2.1 | Gamma Integration | Beginner | Shared `MotionBlurEffect` refactor | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=gamma-correction-integration) |
| 5.3.1.1 | Shadow Map Depth Pass | Intermediate | Light-space ortho projection, depth visualization | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=shadow-mapping-depth) |
| 5.3.1.2 | Shadow Mapping Base | Intermediate | Raw depth compare, shadow acne | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=shadow-mapping-base) |
| 5.3.1.3 | Shadow Mapping + PCF | Intermediate | Slope-scaled bias, oversampling fix, 3×3 PCF | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=shadow-mapping) |
| 5.3.2.1 | Point Shadows (Cubemap) | Advanced | 6-face depth cubemap, linear distance | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=point-shadows) |
| 5.3.2.2 | Soft Point Shadows | Advanced | 20-sample offset disk PCF | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=point-shadows-soft) |
| 5.4 | Normal Mapping & TBN | Intermediate | Tangent-space lighting, normal matrix proof | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=normal-mapping) |
| 5.5.1 | Parallax Mapping | Intermediate | Height-map UV offset | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=parallax-mapping) |
| 5.5.2 | Steep Parallax Mapping | Intermediate | Adaptive multi-layer ray marching | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=steep-parallax-mapping) |
| 5.5.3 | Parallax Occlusion Mapping | Advanced | Linearly interpolated intersection | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=parallax-occlusion-mapping) |
| 5.6 | High Dynamic Range (HDR) | Intermediate | RGBA16F FBO, exposure tone mapping | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=hdr) |
| 5.7 | Bloom | Advanced | MRT bright extraction, ping-pong Gaussian blur | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=bloom) |
| 5.8.1 | Deferred Shading | Advanced | G-Buffer MRT, Web Worker OBJ loading | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=deferred-shading) |
| 5.8.2 | Deferred Light Volumes | Advanced | Radius-bounded light attenuation | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=deferred-shading-volumes) |
| 5.9 | SSAO | Advanced | 64-sample hemisphere kernel, dynamic `uNoiseScale`, blur | [Open](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=ssao) |

### ArcGIS 3D Custom RenderNode

**2 implemented demos** (16 planned placeholder stubs are kept in the repository and listed in [ROADMAP.md](./ROADMAP.md)):

- **RadarScan**: Screen-space depth radar scan (`src/pages/ArcGIS/effects/RadarScan`)
- **TriangleRenderNode**: Custom WebGL2 triangle inside ArcGIS 5.x `RenderNode` (`src/pages/ArcGIS/TriangleRenderNode`)

Live page: <https://kyanoboi.github.io/react-vite-webgl/#/arcgis>

> Note: Online ArcGIS basemap and elevation tiles require internet access.

---

## Controls

| Input | Action |
| --- | --- |
| **Left-drag** | Orbit camera (Yaw / Pitch) |
| **`WASD` / Arrow keys** | Move camera |
| **Scroll wheel** | Zoom (FOV) |
| **`R`** | Reset camera to initial pose |
| **Top-right Parameters panel** | Toggle shading models, shadows, exposure, SSAO, load sample backpack |
| **Right `Notes / Shader` drawer** | Read study guide or inspect/copy live GLSL code |

---

## Quick Start

```bash
git clone https://github.com/kyanoboi/react-vite-webgl.git
cd react-vite-webgl

pnpm install     # postinstall copies @arcgis/core/assets -> public/assets
pnpm dev         # start local dev server
pnpm typecheck   # run TypeScript check
pnpm lint        # run ESLint
pnpm build       # typecheck + production bundle
pnpm preview     # preview dist/
```

To deploy `dist/` to the `gh-pages` branch:

```bash
pnpm deploy
```

Want to add a new WebGL2 lesson? See [docs/contributing-new-demo.md](./docs/contributing-new-demo.md).

---

## Acknowledgements

- Tutorial reference: [LearnOpenGL](https://learnopengl.com/) by Joey de Vries
- Sample 3D model: *Survival Guitar Backpack* by **Berk Gedik** (see [source_attribution.txt](src/pages/OpenGL/models/backpack/source_attribution.txt))
- Libraries: [gl-matrix](https://glmatrix.net/), [lil-gui](https://lil-gui.georgealways.com/), [Three.js `OBJLoader`](https://threejs.org/), [@arcgis/core](https://developers.arcgis.com/javascript/)

## License

[MIT License](./LICENSE) © 2026 kyanoboi
