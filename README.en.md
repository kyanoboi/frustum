<p align="center">
  <a href="https://kyanoboi.github.io/glint/#/lighting">
    <img src="./docs/assets/hero-banner.jpg" alt="Glint · 拾光" width="100%" />
  </a>
</p>

<p align="center">
  <strong>Glint · 拾光</strong> — Catch every glint of light in the browser.
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/#/lighting"><strong>Live Demo</strong></a>
  ·
  <a href="https://kyanoboi.github.io/glint/#/spatial">Spatial 3D</a>
  ·
  <a href="./README.md">简体中文</a>
  ·
  <a href="./CONTRIBUTING.md">Contributing</a>
  ·
  <a href="./LICENSE">MIT</a>
</p>

---

An interactive **Web3D** playground and learning space. Live rendering, parameter controls, concise study notes, and highlighted GLSL source sit side by side — with dark/light themes, bilingual UI, a drag-resizable drawer, and shareable deep links.

| Dark Mode | Light Mode |
| :---: | :---: |
| ![Glint Dark](./docs/assets/preview-dark.png) | ![Glint Light](./docs/assets/preview-light.png) |

---

## Experiments

Controls: Left-drag orbit · `WASD` / Arrows move · Scroll zoom · `R` reset · Drag drawer edge to resize.

| # | Experiment | Key Techniques | Demo |
| :---: | :--- | :--- | :---: |
| 5.1 | Blinn-Phong Lighting | Halfway vector, motion blur FBO | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) |
| 5.2 | Gamma Correction | sRGB decode, linear falloff | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction) |
| 5.2.1 | Gamma Integration | Shared `MotionBlurEffect` | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction-integration) |
| 5.3.1.1 | Shadow Map Depth | Orthographic light depth view | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-depth) |
| 5.3.1.2 | Shadow Mapping Base | Shadow acne comparison | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-base) |
| 5.3.1.3 | Shadow Mapping + PCF | Slope bias, 3×3 PCF | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) |
| 5.3.2.1 | Point Shadows | 6-face depth cubemap | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows) |
| 5.3.2.2 | Soft Point Shadows | 20-sample offset disk PCF | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows-soft) |
| 5.4 | Normal Mapping & TBN | TBN matrix, normal matrix proof | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) |
| 5.5.1 | Parallax Mapping | Height-map UV offset | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-mapping) |
| 5.5.2 | Steep Parallax | Adaptive multi-layer ray march | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=steep-parallax-mapping) |
| 5.5.3 | Parallax Occlusion | Interpolated intersection | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-occlusion-mapping) |
| 5.6 | HDR | `RGBA16F`, exposure tone mapping | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=hdr) |
| 5.7 | Bloom | MRT bright pass, ping-pong blur | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) |
| 5.8.1 | Deferred Shading | Sample backpack, Web Worker | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading) |
| 5.8.2 | Deferred Light Volumes | Attenuation radius bounds | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading-volumes) |
| 5.9 | SSAO | 64-sample kernel, dynamic tiling | [Open](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) |
| 3D | Spatial 3D (`#/spatial`) | `RadarScan`, `TriangleRenderNode` | [Open](https://kyanoboi.github.io/glint/#/spatial) |

---

## Quick Start

```bash
git clone https://github.com/kyanoboi/glint.git
cd glint
pnpm install && pnpm dev
```

Scripts: `pnpm typecheck` · `pnpm lint` · `pnpm build` · `pnpm preview`. Pushes to `main` deploy automatically via GitHub Actions.

---

## Contributing

New Web3D experiments, shader notes, diagrams, and fixes are welcome:

- Report bugs or propose ideas: [GitHub Issues](https://github.com/kyanoboi/glint/issues/new/choose)
- Guides & roadmap: [CONTRIBUTING.md](./CONTRIBUTING.md) · [Add a demo](./docs/contributing-new-demo.md) · [ROADMAP.md](./ROADMAP.md)

---

## Star History

<a href="https://star-history.com/#kyanoboi/glint&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" />
    <img src="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" alt="Star History" width="100%" />
  </picture>
</a>

---

<sub>Credits: [LearnOpenGL](https://learnopengl.com/) & [Berk Gedik](src/pages/OpenGL/models/backpack/source_attribution.txt) · [MIT License](./LICENSE) © 2026 kyanoboi</sub>
