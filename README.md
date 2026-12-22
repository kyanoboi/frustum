<p align="center">
  <a href="https://kyanoboi.github.io/glint/#/lighting">
    <img src="./docs/assets/hero-banner.jpg" alt="Glint · 拾光" width="100%" />
  </a>
</p>

<p align="center">
  <strong>Glint · 拾光</strong> — 在浏览器里，拾起每一束光。
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/#/lighting"><strong>在线演示</strong></a>
  ·
  <a href="https://kyanoboi.github.io/glint/#/spatial">三维地理</a>
  ·
  <a href="./README.en.md">English</a>
  ·
  <a href="./CONTRIBUTING.md">参与共建</a>
  ·
  <a href="./LICENSE">MIT</a>
</p>

---

一个面向 **Web3D** 的交互式实验与学习空间。左侧实时渲染，右上调节参数，右侧同步阅读原理笔记与高亮 GLSL 源码；支持深浅双色、中英双语、可拖拽调宽分栏与 URL 深链直达。

| 暗色模式 | 亮色模式 |
| :---: | :---: |
| ![Glint Dark](./docs/assets/preview-dark.png) | ![Glint Light](./docs/assets/preview-light.png) |

---

## 在线实验

操作：左键拖拽旋转 · `WASD` / 方向键移动 · 滚轮缩放 · `R` 重置视角 · 拖拽右侧边缘调宽。

| 编号 | 实验 | 核心技术 | 体验 |
| :---: | :--- | :--- | :---: |
| 5.1 | Blinn-Phong 高级光照 | 半程向量、运动模糊 FBO | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=advanced-lighting) |
| 5.2 | Gamma 校正 | sRGB 解码、线性衰减 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction) |
| 5.2.1 | Gamma 集成版 | 共享 `MotionBlurEffect` | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=gamma-correction-integration) |
| 5.3.1.1 | 阴影贴图：深度缓冲 | 光源正交深度可视化 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-depth) |
| 5.3.1.2 | 阴影贴图：基础对比 | 阴影痤疮 (Shadow Acne) | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping-base) |
| 5.3.1.3 | 阴影贴图：Bias & PCF | 动态斜率偏移、3×3 PCF | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=shadow-mapping) |
| 5.3.2.1 | 万向点光源阴影 | 6 面深度 Cubemap | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows) |
| 5.3.2.2 | 点光源柔化阴影 | 20 方向偏移圆盘 PCF | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=point-shadows-soft) |
| 5.4 | 法线贴图与切线空间 | TBN 矩阵、逆转置证明图解 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=normal-mapping) |
| 5.5.1 | 基础视差贴图 | 高度图 UV 偏移 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-mapping) |
| 5.5.2 | 陡峭视差贴图 | 自适应多层光线步进 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=steep-parallax-mapping) |
| 5.5.3 | 视差遮蔽贴图 (POM) | 相邻层插值消阶梯 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=parallax-occlusion-mapping) |
| 5.6 | 高动态范围 (HDR) | `RGBA16F`、Exposure 色调映射 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=hdr) |
| 5.7 | Bloom 泛光 | MRT 亮部提取、乒乓高斯模糊 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=bloom) |
| 5.8.1 | 延迟着色 (G-Buffer) | 一键加载背包模型、Web Worker | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading) |
| 5.8.2 | 延迟着色：光体积 | 衰减半径边界优化 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=deferred-shading-volumes) |
| 5.9 | SSAO 环境光遮蔽 | 64 点半球核、动态噪声平铺 | [打开](https://kyanoboi.github.io/glint/#/lighting?demo=ssao) |
| 3D | 三维地理 (`#/spatial`) | `RadarScan`、`TriangleRenderNode` | [打开](https://kyanoboi.github.io/glint/#/spatial) |

---

## 快速开始

```bash
git clone https://github.com/kyanoboi/glint.git
cd glint
pnpm install && pnpm dev
```

其他命令：`pnpm typecheck` · `pnpm lint` · `pnpm build` · `pnpm preview`。推送 `main` 后由 GitHub Actions 自动部署。

---

## 参与共建

欢迎补充新的 Web3D 实验、Shader 注释、图解与改进建议：

- 提交问题或新实验想法：[GitHub Issues](https://github.com/kyanoboi/glint/issues/new/choose)
- 新增实验与贡献说明：[CONTRIBUTING.md](./CONTRIBUTING.md) · [新增实验指南](./docs/contributing-new-demo.md) · [ROADMAP.md](./ROADMAP.md)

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

<sub>致谢 [LearnOpenGL](https://learnopengl.com/) 与 [Berk Gedik](src/pages/OpenGL/models/backpack/source_attribution.txt) · [MIT License](./LICENSE) © 2026 kyanoboi</sub>
