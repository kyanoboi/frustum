<p align="center">
  <a href="https://kyanoboi.github.io/glint/">
    <img src="./docs/assets/hero-banner.jpg" alt="Glint" width="100%" />
  </a>
</p>

<br />

<h2 align="center">在浏览器里，捕捉每一束光。</h2>

<p align="center">
  Glint 是一个交互式 Web3D 学习与实验空间。<br />
  实时光照、着色器源码与三维地理，融于一屏之中。
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/#/lighting"><strong>打开在线演示 ›</strong></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="./README.en.md">English ›</a>
</p>

<br />
<br />

<p align="center">
  <img src="./docs/assets/preview-dark.png" alt="Glint Dark Studio" width="100%" />
</p>

<p align="center">
  <sub><b>暗色工作台</b> — 为光影对比与着色器阅读而生。</sub>
</p>

<br />
<br />

<p align="center">
  <img src="./docs/assets/preview-light.png" alt="Glint Light Studio" width="100%" />
</p>

<p align="center">
  <sub><b>亮色工作台</b> — 明亮通透，侧栏宽度可自由拖拽。</sub>
</p>

<br />
<br />

<table>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <br />
      <strong>直觉</strong><br />
      <sub>左屏渲染，右上调参，右侧对照原理与 GLSL 源码。<br />每一行数学，都即刻化作画面。</sub>
      <br /><br />
    </td>
    <td width="33.3%" align="center" valign="top">
      <br />
      <strong>克制</strong><br />
      <sub>深浅双色、中英双语、无泄漏生命周期。<br />一切只为让你专注在三维本身。</sub>
      <br /><br />
    </td>
    <td width="33.3%" align="center" valign="top">
      <br />
      <strong>生长</strong><br />
      <sub>从光影管线到三维地理，不局限于 WebGL2。<br />为 WebGPU、PBR 与更多想法留白。</sub>
      <br /><br />
    </td>
  </tr>
</table>

<br />
<br />

### 实验

从一束基础高光出发，逐层走过现代实时渲染的核心路径。

<p>
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting">Blinn-Phong</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction">Gamma</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping">阴影与 PCF</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping">法线贴图</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=bloom">HDR 与 Bloom</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/lighting?demo=ssao">延迟渲染与 SSAO</a> &nbsp;&nbsp;/&nbsp;&nbsp;
  <a href="https://kyanoboi.github.io/glint/#/spatial">三维地理</a>
</p>

<details>
<summary>查看全部 18 个在线实验</summary>

<br />

| 章节 | 实验 | 入口 |
| --- | --- | :---: |
| 5.1 | Blinn-Phong 高级光照 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) |
| 5.2 | Gamma 校正基础 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction) |
| 5.2.1 | Gamma 集成版 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction-integration) |
| 5.3.1.1 | 阴影贴图：深度缓冲 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-depth) |
| 5.3.1.2 | 阴影贴图：基础对比 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-base) |
| 5.3.1.3 | 阴影贴图：Bias 与 PCF | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) |
| 5.3.2.1 | 万向点光源阴影 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows) |
| 5.3.2.2 | 点光源柔化阴影 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows-soft) |
| 5.4 | 法线贴图与切线空间 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) |
| 5.5.1 | 基础视差贴图 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-mapping) |
| 5.5.2 | 陡峭视差贴图 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=steep-parallax-mapping) |
| 5.5.3 | 视差遮蔽贴图 (POM) | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-occlusion-mapping) |
| 5.6 | 高动态范围 (HDR) | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=hdr) |
| 5.7 | Bloom 泛光 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) |
| 5.8.1 | 延迟着色 (G-Buffer) | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading) |
| 5.8.2 | 延迟着色：光体积 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading-volumes) |
| 5.9 | SSAO 环境光遮蔽 | [打开 ›](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) |
| Spatial | RadarScan · TriangleRenderNode | [打开 ›](https://kyanoboi.github.io/glint/#/spatial) |

</details>

<br />

### 开始

```bash
git clone https://github.com/kyanoboi/glint.git && cd glint
pnpm install && pnpm dev
```

<br />

### 共建

欢迎补充新的 Web3D 实验、Shader 注释、图解或改进建议。

<p>
  <a href="./CONTRIBUTING.md">贡献指南 ›</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="./docs/contributing-new-demo.md">新增实验 ›</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="./ROADMAP.md">路线图 ›</a> &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://github.com/kyanoboi/glint/issues/new/choose">提交反馈 ›</a>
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
  <sub>致谢 <a href="https://learnopengl.com/">LearnOpenGL</a> 与 <a href="./src/pages/OpenGL/models/backpack/source_attribution.txt">Berk Gedik</a> &nbsp;·&nbsp; <a href="./LICENSE">MIT License</a> © 2026 kyanoboi</sub>
</p>
