<p align="center">
  <a href="https://kyanoboi.github.io/glint/">
    <img src="./docs/assets/hero-banner.jpg" alt="Glint — Interactive Web3D Playground" width="100%" />
  </a>
</p>

<p align="center">
  <strong>Catch every glint of light in the browser.</strong><br />
  <sub>An interactive Web3D playground · lighting pipelines · live GLSL · spatial 3D</sub>
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/"><strong>Live Demo ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="#experiments">Experiments</a>
  &nbsp;·&nbsp;
  <a href="#contributing">Contributing</a>
  &nbsp;·&nbsp;
  <a href="./README.md">简体中文</a>
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/"><img alt="Live" src="https://img.shields.io/badge/demo-live-0ea5e9?style=flat-square&labelColor=13161b" /></a>
  <img alt="Web3D" src="https://img.shields.io/badge/Web3D-WebGL2%20%7C%20GLSL%203.00-38bdf8?style=flat-square&labelColor=13161b" />
  <a href="./LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-34d399?style=flat-square&labelColor=13161b" /></a>
</p>

<br />

<table>
  <tr>
    <td width="50%"><img src="./docs/assets/preview-dark.png" alt="Glint Dark Mode" /></td>
    <td width="50%"><img src="./docs/assets/preview-light.png" alt="Glint Light Mode" /></td>
  </tr>
</table>

<p align="center">
  <sub>Live canvas + parameters + study notes + highlighted GLSL side by side · dark/light theme, bilingual UI, drag-resizable drawer &amp; deep links</sub>
</p>

---

## Experiments

```mermaid
flowchart LR
    A["Blinn-Phong"] --> B["Gamma"] --> C["Shadows & PCF"] --> D["Normal & Parallax"] --> E["HDR & Bloom"] --> F["Deferred & SSAO"] -.-> G["Spatial 3D"]
```

**Featured:**
[Blinn-Phong](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) ·
[Shadow PCF](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) ·
[Normal Mapping](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) ·
[Bloom](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) ·
[SSAO](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) ·
[Spatial 3D (RadarScan)](https://kyanoboi.github.io/glint/#/spatial)

<details>
<summary><b>View all 17 lighting demos + spatial 3D module</b></summary>
<br />

| # | Experiment | Topics | Link |
| :---: | --- | --- | :---: |
| `5.1` | Blinn-Phong Lighting | Halfway vector · motion blur | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) |
| `5.2` | Gamma Correction | sRGB · linear attenuation | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction) |
| `5.2.1` | Gamma Integration | Shared `MotionBlurEffect` | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction-integration) |
| `5.3.1.1` | Shadow Map Depth | Ortho light depth debug | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-depth) |
| `5.3.1.2` | Shadow Mapping Base | Shadow acne comparison | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-base) |
| `5.3.1.3` | Shadow Mapping + PCF | Slope bias · 3×3 PCF | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) |
| `5.3.2.1` | Point Shadows | 6-face depth cubemap | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows) |
| `5.3.2.2` | Soft Point Shadows | 20-sample offset PCF | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows-soft) |
| `5.4` | Normal Mapping & TBN | TBN · normal matrix proof | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) |
| `5.5.1` | Parallax Mapping | Height-map UV offset | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-mapping) |
| `5.5.2` | Steep Parallax | Multi-layer ray marching | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=steep-parallax-mapping) |
| `5.5.3` | Parallax Occlusion | Interpolated intersection | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-occlusion-mapping) |
| `5.6` | HDR | `RGBA16F` · tone mapping | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=hdr) |
| `5.7` | Bloom | MRT · ping-pong Gaussian blur | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) |
| `5.8.1` | Deferred Shading | One-click sample backpack · Worker | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading) |
| `5.8.2` | Deferred Light Volumes | Radius-bounded attenuation | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading-volumes) |
| `5.9` | SSAO | 64-sample kernel · dynamic tiling | [Open ↗](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) |
| `3D` | Spatial 3D (`#/spatial`) | `RadarScan` · `TriangleRenderNode` (16 planned in [ROADMAP.md](./ROADMAP.md)) | [Open ↗](https://kyanoboi.github.io/glint/#/spatial) |

<sub>Controls: Left-drag orbit · `WASD`/Arrows move · Scroll zoom · `R` reset · Drag drawer edge to resize (double-click to reset)</sub>

</details>

---

## Quick Start

```bash
git clone https://github.com/kyanoboi/glint.git && cd glint
pnpm install && pnpm dev
```

<details>
<summary>Scripts &amp; deployment</summary>

```bash
pnpm typecheck   # TypeScript check
pnpm lint        # ESLint
pnpm build       # production bundle
pnpm preview     # preview dist/
```

Pushes to `main` automatically validate, build, and deploy to GitHub Pages via [`.github/workflows/pages.yml`](./.github/workflows/pages.yml).

</details>

---

## Contributing

Glint is built to grow beyond WebGL2 — contributions are warmly welcome:

- **Add an experiment**: PBR, WebGPU, Three.js, or planned spatial 3D effects in [ROADMAP.md](./ROADMAP.md) → [Demo guide](./docs/contributing-new-demo.md)
- **Improve notes & code**: Shader comments, diagrams, optimizations, or translations → [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Share ideas**: Open a [bug report](https://github.com/kyanoboi/glint/issues/new?template=bug_report.md) or [demo proposal](https://github.com/kyanoboi/glint/issues/new?template=feature_or_demo.md)

---

## Star History

<a href="https://star-history.com/#kyanoboi/glint&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" width="100%" />
  </picture>
</a>

---

<p align="center">
  <sub>Credits: <a href="https://learnopengl.com/">LearnOpenGL</a> · Backpack by Berk Gedik (<a href="src/pages/OpenGL/models/backpack/source_attribution.txt">attribution</a>) · <a href="./LICENSE">MIT License</a> © 2026 kyanoboi</sub>
</p>
