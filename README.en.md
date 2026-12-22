<p align="center">
  <a href="https://github.com/kyanoboi/glint">
    <img src="./assets/banner.svg" alt="Glint — 拾光 Banner" width="100%">
  </a>
</p>

<p align="center">
  <a href="./README.md">简体中文</a> · <strong>English</strong> · <a href="https://kyanoboi.github.io/glint/#/lighting">Open Glint</a>
</p>

<p align="center">
  <a href="https://github.com/kyanoboi/glint/stargazers"><img src="https://img.shields.io/github/stars/kyanoboi/glint?style=flat-square&color=1d1d1f" alt="Stars"></a>
  <img src="https://img.shields.io/badge/Experiments-18-2997ff?style=flat-square" alt="Experiments count">
  <img src="https://img.shields.io/badge/Live_GLSL-WebGL2-30d158?style=flat-square" alt="WebGL2 & Live GLSL">
  <img src="https://img.shields.io/badge/Topics-6-6e6e73?style=flat-square" alt="Topics count">
  <a href="https://github.com/kyanoboi/glint/actions/workflows/pages.yml"><img src="https://github.com/kyanoboi/glint/actions/workflows/pages.yml/badge.svg" alt="Deploy Pages"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-slate?style=flat-square" alt="License: MIT"></a>
  <a href="./CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square" alt="PRs Welcome"></a>
</p>

> **Catch every glint of light.** *18 interactive Web3D lighting and spatial experiments* — live parameters, concise study notes, and highlighted GLSL side by side, with dark/light themes, bilingual UI, and a drag-resizable drawer.

Launch [Glint](https://kyanoboi.github.io/glint/#/lighting) directly in your browser — left-drag to orbit, `WASD` to move, press `R` to reset the view.

<table>
  <tr>
    <td width="50%"><img src="./docs/assets/preview-dark.png" alt="Glint Dark Studio" /></td>
    <td width="50%"><img src="./docs/assets/preview-light.png" alt="Glint Light Studio" /></td>
  </tr>
</table>

---

## Contents

- [Lighting Basics](#lighting-basics) (3)
- [Shadow Mapping](#shadow-mapping) (5)
- [Surface Detail](#surface-detail) (4)
- [HDR & Bloom](#hdr--bloom) (2)
- [Deferred Pipeline & AO](#deferred-pipeline--ao) (3)
- [Spatial 3D](#spatial-3d) (1)
- [Tag Legend](#tag-legend)
- [Quick Start](#quick-start)
- [Contributing](#contributing)
- [Star History](#star-history)

---

## Lighting Basics

From halfway-vector specular highlights to linear-space shading.

| Experiment | Link | Description | Tags |
| --- | --- | --- | --- |
| 5.1 Blinn-Phong Lighting | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) | Compare Phong vs Blinn-Phong grazing-angle cutoff with optional motion blur | `Lighting` `FBO` |
| 5.2 Gamma Correction | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction) | Hardware sRGB decode, linear lighting, and quadratic falloff | `Lighting` `sRGB` |
| 5.2.1 Gamma Integration | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction-integration) | Gamma correction integrated with the shared `MotionBlurEffect` | `Lighting` `Post` |

---

## Shadow Mapping

From light-space depth buffers to soft omnidirectional point shadows.

| Experiment | Link | Description | Tags |
| --- | --- | --- | --- |
| 5.3.1.1 Shadow Map Depth | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-depth) | Render orthographic light-space depth and visualize on a debug quad | `Shadow` `FBO` |
| 5.3.1.2 Shadow Mapping Base | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-base) | Raw depth comparison illustrating classic shadow acne | `Shadow` `FBO` |
| 5.3.1.3 Shadow Mapping + PCF | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) | Slope-scaled bias, oversampling clamp, and 3×3 PCF soft shadows | `Shadow` `PCF` |
| 5.3.2.1 Point Shadows | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows) | 6-face depth cubemap storing normalized linear distance | `Shadow` `Cubemap` |
| 5.3.2.2 Soft Point Shadows | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows-soft) | 20-sample offset disk PCF with distance-scaled radius | `Shadow` `PCF` |

---

## Surface Detail

Add believable relief and depth to flat geometry without extra triangles.

| Experiment | Link | Description | Tags |
| --- | --- | --- | --- |
| 5.4 Normal Mapping & TBN | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) | Tangent-space shading with included inverse-transpose normal matrix proof | `Surface` `TBN` |
| 5.5.1 Parallax Mapping | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-mapping) | Shift UVs along the tangent-space view ray using a height map | `Surface` `UV` |
| 5.5.2 Steep Parallax | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=steep-parallax-mapping) | Adaptive multi-layer ray marching across depth layers | `Surface` `Raymarch` |
| 5.5.3 Parallax Occlusion | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-occlusion-mapping) | Interpolated hit layer eliminating discrete stair-stepping | `Surface` `Raymarch` |

---

## HDR & Bloom

Step beyond `[0, 1]` clamping for natural exposure and glow.

| Experiment | Link | Description | Tags |
| --- | --- | --- | --- |
| 5.6 HDR | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=hdr) | Render into `RGBA16F` and tune exposure tone mapping live | `Post` `HDR` |
| 5.7 Bloom | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) | MRT bright extraction blended after separable ping-pong Gaussian blur | `Post` `MRT` |

---

## Deferred Pipeline & AO

Modern multi-pass architectures built for many lights and contact occlusion.

| Experiment | Link | Description | Tags |
| --- | --- | --- | --- |
| 5.8.1 Deferred Shading | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading) | Decoupled G-Buffer with one-click sample backpack & custom `.obj` upload | `Deferred` `MRT` `Worker` |
| 5.8.2 Deferred Light Volumes | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading-volumes) | Effective light radius derived from quadratic attenuation | `Deferred` `MRT` `Worker` |
| 5.9 SSAO | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) | 64-sample hemisphere kernel, dynamic `uNoiseScale`, and 4×4 blur | `Deferred` `SSAO` `Worker` |

---

## Spatial 3D

Custom WebGL2 `RenderNode` shaders injected directly into a global `SceneView` pipeline.

| Module | Link | Description | Tags |
| --- | --- | --- | --- |
| RadarScan · TriangleRenderNode | [Open](https://kyanoboi.github.io/glint/#/spatial) | Screen-space depth radar scan & base triangle node (16 planned in [ROADMAP.md](./ROADMAP.md)) | `Spatial` `WebGL2` |

---

## Tag Legend

`Lighting` Shading models · `Shadow` Shadow mapping · `Surface` Surface relief · `Post` Post-processing · `Deferred` Deferred pipeline · `FBO` / `MRT` Framebuffers & multiple render targets · `PCF` Soft filtering · `Worker` Zero-copy Web Worker OBJ loader · `Spatial` Spatial 3D

---

## Quick Start

```bash
git clone https://github.com/kyanoboi/glint.git
cd glint
pnpm install && pnpm dev
```

Scripts: `pnpm typecheck` · `pnpm lint` · `pnpm build` · `pnpm preview` (pushes to `main` deploy automatically via GitHub Actions).

---

## Contributing

New Web3D experiments, shader annotations, diagrams, and refinements are always welcome — **both PRs and Issues!**

- Report a bug or share an idea: [GitHub Issues](https://github.com/kyanoboi/glint/issues/new/choose)
- Add an experiment: [docs/contributing-new-demo.md](./docs/contributing-new-demo.md)
- Planned spatial effects & future topics: [ROADMAP.md](./ROADMAP.md)
- Full guidelines: [CONTRIBUTING.md](./CONTRIBUTING.md)

---

## Star History

<a href="https://star-history.com/#kyanoboi/glint&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" />
    <img src="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" alt="Star History Chart" width="100%">
  </picture>
</a>

> Licensed under the [MIT License](./LICENSE) · Thanks to [LearnOpenGL](https://learnopengl.com/) and [Berk Gedik](src/pages/OpenGL/models/backpack/source_attribution.txt) · If Glint helps you, consider giving it a Star.
