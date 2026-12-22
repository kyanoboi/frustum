<p align="center">
  <a href="https://kyanoboi.github.io/glint/">
    <img src="./docs/assets/hero-banner.jpg" alt="Glint" width="100%" />
  </a>
</p>

<br />

<h2 align="center">Catch every glint of light in the browser.</h2>

<p align="center">
  Glint is an interactive Web3D playground and learning space.<br />
  Real-time lighting, live GLSL shaders, and spatial 3D — composed in a single quiet frame.
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/#/lighting"><strong>Launch Live Demo ›</strong></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="./README.md">简体中文 ›</a>
</p>

<br />
<br />

<p align="center">
  <img src="./docs/assets/preview-dark.png" alt="Glint Dark Studio" width="100%" />
</p>

<p align="center">
  <sub><b>Dark Studio</b> — Built for lighting contrast and shaders.</sub>
</p>

<br />
<br />

<p align="center">
  <img src="./docs/assets/preview-light.png" alt="Glint Light Studio" width="100%" />
</p>

<p align="center">
  <sub><b>Light Studio</b> — Airy, sharp, and freely resizable.</sub>
</p>

<br />
<br />

<table>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <br />
      <strong>Intuitive</strong><br />
      <sub>Live canvas, parameters, notes, and highlighted GLSL side by side.<br />Every equation turns into light immediately.</sub>
      <br /><br />
    </td>
    <td width="33.3%" align="center" valign="top">
      <br />
      <strong>Restrained</strong><br />
      <sub>Dark and light themes, bilingual UI, leak-free lifecycles.<br />Nothing stands between you and the scene.</sub>
      <br /><br />
    </td>
    <td width="33.3%" align="center" valign="top">
      <br />
      <strong>Open-ended</strong><br />
      <sub>Starting with WebGL2 lighting and spatial 3D.<br />Ready to grow into WebGPU, PBR, and beyond.</sub>
      <br /><br />
    </td>
  </tr>
</table>

<br />
<br />

### Experiments

From a single specular highlight to modern multi-pass rendering pipelines.

<p>
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting">Blinn-Phong</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction">Gamma</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping">Shadows &amp; PCF</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping">Normal Mapping</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=bloom">HDR &amp; Bloom</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=ssao">Deferred &amp; SSAO</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/spatial">Spatial 3D</a>
</p>

<details>
<summary>View all 18 live experiments</summary>

<br />

| # | Experiment | Link |
| --- | --- | :---: |
| 5.1 | Blinn-Phong Lighting | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) |
| 5.2 | Gamma Correction | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction) |
| 5.2.1 | Gamma Integration | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction-integration) |
| 5.3.1.1 | Shadow Map Depth | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-depth) |
| 5.3.1.2 | Shadow Mapping Base | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-base) |
| 5.3.1.3 | Shadow Mapping + PCF | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) |
| 5.3.2.1 | Point Shadows | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows) |
| 5.3.2.2 | Soft Point Shadows | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows-soft) |
| 5.4 | Normal Mapping &amp; TBN | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) |
| 5.5.1 | Parallax Mapping | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-mapping) |
| 5.5.2 | Steep Parallax | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=steep-parallax-mapping) |
| 5.5.3 | Parallax Occlusion | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-occlusion-mapping) |
| 5.6 | HDR | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=hdr) |
| 5.7 | Bloom | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) |
| 5.8.1 | Deferred Shading | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading) |
| 5.8.2 | Deferred Light Volumes | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading-volumes) |
| 5.9 | SSAO | [Open ›](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) |
| Spatial | RadarScan · TriangleRenderNode | [Open ›](https://kyanoboi.github.io/glint/#/spatial) |

</details>

<br />

### Start

```bash
git clone https://github.com/kyanoboi/glint.git && cd glint
pnpm install && pnpm dev
```

<br />

### Contribute

New Web3D experiments, shader annotations, diagrams, and refinements are always welcome.

<p>
  <a href="./CONTRIBUTING.md">Contributing ›</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="./docs/contributing-new-demo.md">Add an experiment ›</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="./ROADMAP.md">Roadmap ›</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://github.com/kyanoboi/glint/issues/new/choose">Open an issue ›</a>
</p>

<br />
<br />

<p align="center">
  <a href="https://star-history.com/#kyanoboi/glint&Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date&theme=dark" />
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" />
      <img alt="Star History" src="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" width="100%" />
    </picture>
  </a>
</p>

<br />

<p align="center">
  <sub>Credits: <a href="https://learnopengl.com/">LearnOpenGL</a> and <a href="./src/pages/OpenGL/models/backpack/source_attribution.txt">Berk Gedik</a> &nbsp;·&nbsp; <a href="./LICENSE">MIT License</a> © 2026 kyanoboi</sub>
</p>
