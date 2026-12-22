<p align="center">
  <a href="https://kyanoboi.github.io/glint/">
    <img src="./docs/assets/hero-banner.jpg" alt="Glint — Interactive Web3D Playground" width="100%" />
  </a>
</p>

<p align="center">
  <strong>在浏览器里，捕捉每一束光。</strong><br />
  <sub>交互式 Web3D 学习与实验空间 · 光影管线 · 实时 GLSL · 三维地理</sub>
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/"><strong>在线演示 ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="#实验目录">实验目录</a>
  &nbsp;·&nbsp;
  <a href="#参与共建">参与共建</a>
  &nbsp;·&nbsp;
  <a href="./README.en.md">English</a>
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
  <sub>实时渲染 + 参数调节 + 原理笔记 + 高亮 GLSL 源码同屏对照 · 支持深浅双色、中英双语、可拖拽调宽分栏与 URL 深链</sub>
</p>

---

## 实验目录

```mermaid
flowchart LR
    A["Blinn-Phong"] --> B["Gamma 校正"] --> C["阴影映射 & PCF"] --> D["法线 & 视差"] --> E["HDR & Bloom"] --> F["延迟渲染 & SSAO"] -.-> G["三维地理 3D"]
```

**精选直达：**
[Blinn-Phong](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) ·
[Shadow PCF](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) ·
[Normal Mapping](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) ·
[Bloom](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) ·
[SSAO](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) ·
[三维地理 (RadarScan)](https://kyanoboi.github.io/glint/#/spatial)

<details>
<summary><b>展开全部 17 个光影实验 + 三维地理模块</b></summary>
<br />

| 章节 | 主题 | 关键词 | 入口 |
| :---: | --- | --- | :---: |
| `5.1` | Blinn-Phong 高级光照 | 半程向量 · 运动模糊 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) |
| `5.2` | Gamma 校正基础 | sRGB · 线性衰减 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction) |
| `5.2.1` | Gamma 集成版 | 共享 `MotionBlurEffect` | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction-integration) |
| `5.3.1.1` | 阴影贴图：深度缓冲 | 光源正交深度可视化 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-depth) |
| `5.3.1.2` | 阴影贴图：基础对比 | 阴影痤疮 (Acne) | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-base) |
| `5.3.1.3` | 阴影贴图：Bias & PCF | 动态偏移 · 3×3 PCF | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) |
| `5.3.2.1` | 万向点光源阴影 | 6 面深度 Cubemap | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows) |
| `5.3.2.2` | 点光源柔化阴影 | 20 方向偏移 PCF | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows-soft) |
| `5.4` | 法线贴图与切线空间 | TBN · 逆转置法线矩阵图解 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) |
| `5.5.1` | 基础视差贴图 | 高度图 UV 偏移 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-mapping) |
| `5.5.2` | 陡峭视差贴图 | 多层光线步进 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=steep-parallax-mapping) |
| `5.5.3` | 视差遮蔽贴图 (POM) | 线性插值消阶梯 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-occlusion-mapping) |
| `5.6` | 高动态范围 (HDR) | `RGBA16F` · Tone Mapping | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=hdr) |
| `5.7` | Bloom 泛光 | MRT · 乒乓高斯模糊 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) |
| `5.8.1` | 延迟着色 (G-Buffer) | 一键加载背包模型 · Web Worker | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading) |
| `5.8.2` | 延迟着色：光体积 | 衰减半径边界优化 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading-volumes) |
| `5.9` | SSAO 环境光遮蔽 | 64 点半球核 · 动态噪声平铺 | [打开 ↗](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) |
| `3D` | 三维地理 (`#/spatial`) | `RadarScan` · `TriangleRenderNode`（另 16 项规划见 [ROADMAP.md](./ROADMAP.md)） | [打开 ↗](https://kyanoboi.github.io/glint/#/spatial) |

<sub>操作：左键拖拽旋转 · `WASD`/方向键移动 · 滚轮缩放 · `R` 重置视角 · 拖拽右侧面板边缘调宽（双击恢复默认）</sub>

</details>

---

## 快速开始

```bash
git clone https://github.com/kyanoboi/glint.git && cd glint
pnpm install && pnpm dev
```

<details>
<summary>常用脚本与自动部署</summary>

```bash
pnpm typecheck   # TypeScript 检查
pnpm lint        # ESLint 检查
pnpm build       # 生产构建
pnpm preview     # 本地预览
```

推送到 `main` 会通过 [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) 自动构建并发布至 GitHub Pages。

</details>

---

## 参与共建

Glint 不局限于 WebGL2，欢迎一起把它打磨成更好逛、更好学的 Web3D 空间：

- **补充新实验**：PBR、WebGPU、Three.js 或 [ROADMAP.md](./ROADMAP.md) 中的三维地理特效 → [新增实验指南](./docs/contributing-new-demo.md)
- **完善笔记与源码**：Shader 注释、图解、性能优化或双语校对 → [CONTRIBUTING.md](./CONTRIBUTING.md)
- **反馈与建议**：提交 [Bug 反馈](https://github.com/kyanoboi/glint/issues/new?template=bug_report.md) 或 [新示例建议](https://github.com/kyanoboi/glint/issues/new?template=feature_or_demo.md)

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
  <sub>致谢：<a href="https://learnopengl.com/">LearnOpenGL</a> · Backpack by Berk Gedik (<a href="src/pages/OpenGL/models/backpack/source_attribution.txt">attribution</a>) · <a href="./LICENSE">MIT License</a> © 2026 kyanoboi</sub>
</p>
