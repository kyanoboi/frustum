<p align="center">
  <img src="./docs/assets/hero-banner.jpg" alt="Glint — Interactive Web3D Playground" width="100%" />
</p>

<h1 align="center">G L I N T</h1>

<p align="center">
  <strong>在浏览器里，捕捉每一束光。</strong><br />
  <sub>面向未来的交互式 Web3D 游乐场与学习工作台 · 光影管线 · 实时 GLSL 着色器 · GIS 3D</sub>
</p>

<p align="center">
  <a href="https://kyanoboi.github.io/glint/"><strong>立即体验在线演示 ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#实验目录">实验目录</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#快速开始">快速开始</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="./README.en.md">English</a>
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
      <strong>🎛️ 边调边懂</strong><br /><br />
      不再是枯燥的代码堆砌。左边实时渲染、右上调节参数、右侧同步阅读原理解析与高亮 GLSL 源码，<strong>面板边缘可自由拖拽调宽</strong>。
    </td>
    <td width="33.3%" valign="top">
      <strong>🧭 不止于 WebGL2</strong><br /><br />
      今天从 LearnOpenGL 第 5 章高级光照与 ArcGIS 3D <code>RenderNode</code> 起步；未来会持续容纳 PBR、WebGPU、Three.js 与更多 Web3D 在线实验。
    </td>
    <td width="33.3%" valign="top">
      <strong>✨ 为体验打磨</strong><br /><br />
      深色 / 亮色双主题、中英双语一键切换、URL 深链分享、统一资源释放防泄漏，以及 Web Worker 零拷贝 OBJ 模型解析。
    </td>
  </tr>
</table>

<br />

## 界面预览

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/preview-dark.png" alt="Glint Dark Mode" />
      <br /><sub><b>暗色工作台</b> · 专注光影对比与着色器阅读</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/preview-light.png" alt="Glint Light Mode" />
      <br /><sub><b>亮色工作台</b> · 清爽日间学习体验（支持拖拽分栏）</sub>
    </td>
  </tr>
</table>

---

## 光影进阶路线

```mermaid
flowchart LR
    A["1. Blinn-Phong<br/>半程向量高光"] --> B["2. Gamma 校正<br/>线性空间光照"]
    B --> C["3. 阴影映射<br/>Bias · PCF · Cubemap"]
    C --> D["4–5. 表面细节<br/>法线 · 视差 · POM"]
    D --> E["6–7. HDR & Bloom<br/>浮点 FBO · 乒乓模糊"]
    E --> F["8–9. 延迟管线<br/>G-Buffer · 光体积 · SSAO"]
    F -.-> G["ArcGIS 3D<br/>自定义 RenderNode"]
```

---

## 实验目录

### 01 · 实时光照与着色管线（17 个可交互示例）

| 章节 | 实验主题 | 难度 | 关键词 | 直达 |
| :---: | --- | :---: | --- | :---: |
| `5.1` | **Blinn-Phong 高级光照** | 入门 | 半程向量 · 高光断层 · 运动模糊 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=advanced-lighting) |
| `5.2` | **Gamma 校正基础** | 入门 | sRGB 解码 · 线性空间 · 二次衰减 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=gamma-correction) |
| `5.2.1` | **Gamma 集成版** | 入门 | 复用共享 `MotionBlurEffect` | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=gamma-correction-integration) |
| `5.3.1.1` | **阴影贴图：深度缓冲** | 进阶 | 正交光空间 · Depth FBO 可视化 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=shadow-mapping-depth) |
| `5.3.1.2` | **阴影贴图：基础对比** | 进阶 | 深度比较 · 阴影痤疮 (Acne) | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=shadow-mapping-base) |
| `5.3.1.3` | **阴影贴图：Bias & PCF** | 进阶 | 斜率偏移 · 过采样 · 3×3 PCF | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=shadow-mapping) |
| `5.3.2.1` | **万向点光源阴影** | 高级 | 6 面深度 Cubemap · 线性距离 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=point-shadows) |
| `5.3.2.2` | **点光源柔化阴影** | 高级 | 20 方向偏移圆盘 PCF | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=point-shadows-soft) |
| `5.4` | **法线贴图与切线空间** | 进阶 | TBN 矩阵 · 附法线矩阵推导图解 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=normal-mapping) |
| `5.5.1` | **基础视差贴图** | 进阶 | 高度图 UV 偏移 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=parallax-mapping) |
| `5.5.2` | **陡峭视差贴图** | 进阶 | 自适应多层光线步进 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=steep-parallax-mapping) |
| `5.5.3` | **视差遮蔽贴图 (POM)** | 高级 | 相邻层插值消除阶梯走样 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=parallax-occlusion-mapping) |
| `5.6` | **高动态范围 (HDR)** | 进阶 | `RGBA16F` 浮点缓冲 · Exposure 色调映射 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=hdr) |
| `5.7` | **Bloom 泛光效果** | 高级 | MRT 亮部提取 · 分离式乒乓高斯模糊 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=bloom) |
| `5.8.1` | **延迟着色 (G-Buffer)** | 高级 | 几何/光照解耦 · 一键加载背包模型 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=deferred-shading) |
| `5.8.2` | **延迟着色：光体积裁剪** | 高级 | 衰减半径边界优化 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=deferred-shading-volumes) |
| `5.9` | **屏幕空间环境光遮蔽 (SSAO)** | 高级 | 64 点半球核 · 动态 `uNoiseScale` · 模糊 | [打开 ↗](https://kyanoboi.github.io/glint/#/opengl?demo=ssao) |

### 02 · WebGIS 3D 着色器（ArcGIS Maps SDK 5.x）

在真实地球场景的 `SceneView` 渲染管线中注入自定义 WebGL2 `RenderNode`：

- **[RadarScan](https://kyanoboi.github.io/glint/#/arcgis)** — 基于屏幕空间深度重建的地形贴合雷达扫描波
- **[TriangleRenderNode](https://kyanoboi.github.io/glint/#/arcgis)** — 自定义 `RenderNode` 注入着色器的最小实践
- 另有 **16 个规划中的三维特效占位模块**，完整清单见 [ROADMAP.md](./ROADMAP.md)

<sub>注：ArcGIS 底图与高程瓦片需要外网访问，离线环境会提示切换。</sub>

---

## 操控速查

| 输入 | 效果 |
| --- | --- |
| **按住左键拖拽** | 自由环视旋转（Yaw / Pitch） |
| **`W` `A` `S` `D` / 方向键** | 前后左右漫游 |
| **鼠标滚轮** | 调整 FOV 缩放视角 |
| **`R` 键** | 一键重置相机到初始视角 |
| **拖拽右侧面板左边缘** | 自由调整笔记 / GLSL 宽度（双击恢复默认） |
| **顶栏 ☀️/🌙 与 中/EN** | 实时切换亮/暗色主题与中英双语（自动记忆偏好） |

---

## 工程架构亮点

Glint 不仅关注「画出来」，也把 Web3D 常见工程问题做了清晰封装：

```mermaid
flowchart TB
    UI["React Studio Shell<br/>目录 · 深链 · 双语 · 主题 · 可拖拽分栏"] --> Scene["DemoScene 统一生命周期<br/>resize() · resetCamera() · destroy()"]
    Scene --> Core["共享渲染工具层 src/pages/OpenGL/utils/<br/>Camera · CameraEvent · Shader · MotionBlur"]
    Scene --> PP["PostProcessRenderer<br/>Ping-Pong FBO 串联后处理"]
    Scene --> Worker["ModelLoadClass + loadModel.ts<br/>Web Worker Transferable 零拷贝解析 OBJ"]
```

- **干净的生命周期**：切换实验自动取消 `requestAnimationFrame`、销毁 `lil-gui`、解绑事件并重建纯净 WebGL2 上下文。
- **动态画布同步**：`ResizeObserver` 驱动画布像素尺寸、viewport、离屏 FBO 与 `uNoiseScale` 实时对齐。
- **资产去重**：将重复的 `wood.png` / `toy_box_*.png` 与 59 份重复工具类收敛至公共目录，`5.advanced_lighting/` 净减 **~15 MB**。

想添加自己的第一个 Web3D 实验？只需 3 步，详见 [docs/contributing-new-demo.md](./docs/contributing-new-demo.md)。

---

## 快速开始

```bash
git clone https://github.com/kyanoboi/glint.git
cd glint

pnpm install     # postinstall 自动拷贝 @arcgis/core 资源到 public/assets
pnpm dev         # 启动本地开发服务器
```

<details>
<summary><b>更多命令与自动部署</b></summary>

```bash
pnpm typecheck   # TypeScript 严格类型检查
pnpm lint        # ESLint 检查
pnpm build       # 类型检查 + 生产构建
pnpm preview     # 本地预览 dist/
```

每次推送到 `main` 分支都会通过 [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) 自动完成校验、构建并部署到 GitHub Pages，无需维护 `gh-pages` 分支。

</details>

<details>
<summary><b>目录结构</b></summary>

```text
src/
├── components/AppHeader.tsx         # 顶栏导航、主题与语言切换
├── i18n/                            # 轻量中英双语 Context
├── theme/                           # 暗色 / 亮色主题 Context
├── pages/
│   ├── OpenGL/
│   │   ├── assets/textures/         # 去重共享纹理
│   │   ├── models/backpack/         # 内置示例 OBJ 模型（一键加载）
│   │   ├── components/              # StudyDrawer + ShaderCodeViewer
│   │   ├── utils/                   # 共享渲染工具 · 后处理管线 · Web Worker
│   │   ├── 5.advanced_lighting/     # 17 个光照实验
│   │   └── config.ts                # 课程双语元数据与 GLSL 单一数据源
│   └── ArcGIS/                      # ArcGIS 3D 自定义 RenderNode 与规划占位
docs/
├── assets/                          # README 视觉资产
└── contributing-new-demo.md         # 新增实验指南
ROADMAP.md                           # 后续 Web3D 与 GIS 特效路线图
```

</details>

---

## 致谢

- 教程灵感：[LearnOpenGL](https://learnopengl.com/)（Joey de Vries）
- 内置示例模型：*Survival Guitar Backpack* by **Berk Gedik**（见 [source_attribution.txt](src/pages/OpenGL/models/backpack/source_attribution.txt)）
- 核心依赖：[gl-matrix](https://glmatrix.net/) · [lil-gui](https://lil-gui.georgealways.com/) · [Three.js `OBJLoader`](https://threejs.org/) · [@arcgis/core](https://developers.arcgis.com/javascript/)

---

<p align="center">
  如果 Glint 帮你更直观地理解了一束光、一张阴影图或一段 Shader，欢迎点个 <strong>Star ⭐</strong><br />
  <a href="./LICENSE">MIT License</a> © 2026 <a href="https://github.com/kyanoboi">kyanoboi</a>
</p>
