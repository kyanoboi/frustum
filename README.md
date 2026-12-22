<p align="center">
  <a href="https://github.com/kyanoboi/glint">
    <img src="./assets/banner.svg" alt="Glint — 拾光 Banner" width="100%">
  </a>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="./README.en.md">English</a> · <a href="https://kyanoboi.github.io/glint/#/lighting">打开 Glint</a>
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

> **在浏览器里，拾起每一束光。** *18 个可交互的 Web3D 光影与三维地理实验* — 实时调参、原理笔记与高亮 GLSL 源码同屏对照，支持深浅双色、中英双语与可拖拽调宽分栏。

直接打开 [Glint](https://kyanoboi.github.io/glint/#/lighting) 即可边调参数边读着色器 — 拖拽左键环视，`WASD` 移动，按 `R` 重置视角。

<table>
  <tr>
    <td width="50%"><img src="./docs/assets/preview-dark.png" alt="Glint Dark Studio" /></td>
    <td width="50%"><img src="./docs/assets/preview-light.png" alt="Glint Light Studio" /></td>
  </tr>
</table>

---

## 目录

- [光影基础](#光影基础) (3)
- [阴影映射](#阴影映射) (5)
- [表面细节](#表面细节) (4)
- [HDR 与泛光](#hdr-与泛光) (2)
- [延迟管线与环境光遮蔽](#延迟管线与环境光遮蔽) (3)
- [三维地理](#三维地理) (1)
- [标签说明](#标签说明)
- [快速开始](#快速开始)
- [参与共建](#参与共建)
- [Star History](#star-history)

---

## 光影基础

从半程向量镜面高光到线性空间光照计算。

| 实验 | 入口 | 简介 | 标签 |
| --- | --- | --- | --- |
| 5.1 Blinn-Phong 高级光照 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) | 对比 Phong 与 Blinn-Phong 在大入射角下的高光断层，并附屏幕空间运动模糊 | `Lighting` `FBO` |
| 5.2 Gamma 校正基础 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction) | 理解 sRGB 纹理硬件解码、线性空间光照与二次衰减 | `Lighting` `sRGB` |
| 5.2.1 Gamma 集成版 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction-integration) | 将 Gamma 校正与共享 `MotionBlurEffect` 解耦集成 | `Lighting` `Post` |

---

## 阴影映射

从光源深度缓冲一路进阶到柔化点光源阴影。

| 实验 | 入口 | 简介 | 标签 |
| --- | --- | --- | --- |
| 5.3.1.1 阴影贴图：深度缓冲 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-depth) | 从平行光正交视角渲染深度图，并通过调试四边形可视化 | `Shadow` `FBO` |
| 5.3.1.2 阴影贴图：基础对比 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-base) | 原始深度比较，直观观察阴影痤疮 (Shadow Acne) | `Shadow` `FBO` |
| 5.3.1.3 阴影贴图：Bias & PCF | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) | 动态斜率偏移消除痤疮、处理远平面过采样与 3×3 PCF 软阴影 | `Shadow` `PCF` |
| 5.3.2.1 万向点光源阴影 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows) | 6 面深度 Cubemap 存储线性距离，实现全向点光源阴影 | `Shadow` `Cubemap` |
| 5.3.2.2 点光源柔化阴影 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows-soft) | 20 方向偏移圆盘 PCF 与随距离自适应的采样半径 | `Shadow` `PCF` |

---

## 表面细节

不增加任何三角面，让平坦表面长出真实的凹凸与深度。

| 实验 | 入口 | 简介 | 标签 |
| --- | --- | --- | --- |
| 5.4 法线贴图与切线空间 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) | TBN 切线空间光照，附逆转置法线矩阵推导图解 | `Surface` `TBN` |
| 5.5.1 基础视差贴图 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-mapping) | 根据高度图沿视线偏移 UV，模拟凹凸遮挡 | `Surface` `UV` |
| 5.5.2 陡峭视差贴图 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=steep-parallax-mapping) | 自适应多层光线步进查找高度场交点 | `Surface` `Raymarch` |
| 5.5.3 视差遮蔽贴图 (POM) | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-occlusion-mapping) | 对交点前后两层线性插值，消除阶梯断层 | `Surface` `Raymarch` |

---

## HDR 与泛光

突破 `[0, 1]` 亮度上限，还原真实的曝光与辉光。

| 实验 | 入口 | 简介 | 标签 |
| --- | --- | --- | --- |
| 5.6 高动态范围 (HDR) | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=hdr) | 渲染到 `RGBA16F` 浮点缓冲，实时调节 Exposure 色调映射 | `Post` `HDR` |
| 5.7 Bloom 泛光 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) | MRT 提取亮部纹理，经分离式乒乓高斯模糊与原图叠加 | `Post` `MRT` |

---

## 延迟管线与环境光遮蔽

面向大规模多光源与接触阴影的现代多 Pass 渲染管线。

| 实验 | 入口 | 简介 | 标签 |
| --- | --- | --- | --- |
| 5.8.1 延迟着色 (G-Buffer) | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading) | 几何与光照解耦，支持一键加载内置背包模型与自定义 `.obj` | `Deferred` `MRT` `Worker` |
| 5.8.2 延迟着色：光体积 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading-volumes) | 按衰减公式反解有效照明半径，跳过无关像素计算 | `Deferred` `MRT` `Worker` |
| 5.9 SSAO 环境光遮蔽 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) | 64 点半球采样核、动态 `uNoiseScale` 噪声平铺与 4×4 模糊去噪 | `Deferred` `SSAO` `Worker` |

---

## 三维地理

在真实地球场景的 `SceneView` 渲染管线中注入自定义 WebGL2 `RenderNode`。

| 模块 | 入口 | 简介 | 标签 |
| --- | --- | --- | --- |
| RadarScan · TriangleRenderNode | [打开](https://kyanoboi.github.io/glint/#/spatial) | 屏幕空间深度重建雷达扫描与基础三角形注入（另有 16 项规划见 [ROADMAP.md](./ROADMAP.md)） | `Spatial` `WebGL2` |

---

## 标签说明

`Lighting` 光照模型 · `Shadow` 阴影技术 · `Surface` 表面细节 · `Post` 后处理 · `Deferred` 延迟渲染 · `FBO` / `MRT` 帧缓冲与多渲染目标 · `PCF` 软阴影滤波 · `Worker` Web Worker 零拷贝模型解析 · `Spatial` 三维地理

---

## 快速开始

```bash
git clone https://github.com/kyanoboi/glint.git
cd glint
pnpm install && pnpm dev
```

常用命令：`pnpm typecheck` · `pnpm lint` · `pnpm build` · `pnpm preview`（推送 `main` 后由 GitHub Actions 自动部署）。

---

## 参与共建

欢迎补充新的 Web3D 实验、Shader 注释、图解与改进建议 — **PR 和 Issue 都欢迎！**

- 报告问题或提出想法：[GitHub Issues](https://github.com/kyanoboi/glint/issues/new/choose)
- 新增一个实验：[docs/contributing-new-demo.md](./docs/contributing-new-demo.md)
- 查看规划中的 16 个空间特效与后续主题：[ROADMAP.md](./ROADMAP.md)
- 完整贡献指南：[CONTRIBUTING.md](./CONTRIBUTING.md)

---

## Star History

<a href="https://star-history.com/#kyanoboi/glint&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" />
    <img src="https://api.star-history.com/svg?repos=kyanoboi/glint&type=Date" alt="Star History Chart" width="100%">
  </picture>
</a>

> 基于 [MIT License](./LICENSE) 开源 · 致谢 [LearnOpenGL](https://learnopengl.com/) 与 [Berk Gedik](src/pages/OpenGL/models/backpack/source_attribution.txt) · 如果这个项目对你有帮助，欢迎点一颗 Star。
