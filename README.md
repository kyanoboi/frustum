# WebGL2 图形学实验台 (WebGL2 Lighting Lab)

**简体中文** | [English](./README.en.md)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-38bdf8?style=flat-square)](https://kyanoboi.github.io/react-vite-webgl/)
[![WebGL2](https://img.shields.io/badge/WebGL2-GLSL%20ES%203.00-0f172a?style=flat-square)](https://www.khronos.org/webgl/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?style=flat-square)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-34d399?style=flat-square)](./LICENSE)

基于 **React 18 + TypeScript + Vite 6** 构建的交互式 **WebGL2 / GLSL ES 3.00** 学习实验室，完整实现 **LearnOpenGL 第 5 章「高级光照（Advanced Lighting）」** 全部 **17 个可交互示例**，并包含 **ArcGIS Maps SDK for JavaScript 5.x** 自定义 `RenderNode` 三维着色器实践。

每个课程都支持 **中英双语切换**、**实时参数调节（lil-gui）**、**内置原理笔记与渲染管线拆解**，以及**并排 GLSL 着色器源码查看与复制**。

> 在线体验：<https://kyanoboi.github.io/react-vite-webgl/>

---

## 核心特性

- **17 个渐进式 WebGL2 高级光照示例**：从 Blinn-Phong、Gamma 校正、阴影贴图、万向点光源柔化阴影，到法线贴图、视差/陡峭/遮蔽贴图、HDR、Bloom、延迟渲染（G-Buffer / 光体积）与 SSAO。
- **边看边学（Built-in Study Drawer）**：内置原理笔记、核心公式、渲染管线步骤、`4. Normal Mapping` 法线矩阵推导图解，以及实时语法高亮的 Vertex/Fragment Shader 源码面板。
- **中英双语（zh / EN）**：顶栏一键切换语言，覆盖导航、目录、学习笔记、实验提示与部分控制面板。
- **工程化亮点**：
  - 统一的 [`DemoScene`](src/pages/OpenGL/utils/types.ts) 生命周期管理，切换课程自动取消 `requestAnimationFrame`、销毁 `lil-gui`、解绑事件并释放 GPU 资源。
  - [`CameraEventClass`](src/pages/OpenGL/utils/class/CameraEventClass.ts) 支持左键拖拽旋转、`WASD`/方向键移动、滚轮缩放与 `R` 键重置视角，并接入 `ResizeObserver` 动态自适应画布尺寸。
  - [`ModelLoadClass`](src/pages/OpenGL/utils/class/ModelLoadClass.ts) + [`loadModel.ts`](src/pages/OpenGL/utils/work/loadModel.ts) 实现 **Web Worker 零拷贝（Transferable ArrayBuffer）OBJ 模型解析**，支持一键加载内置示例背包模型或上传自定义 `.obj`。
  - [`PostProcessRenderer`](src/pages/OpenGL/utils/postprocess/PostProcessRenderer.ts) 乒乓缓冲（Ping-Pong FBO）后处理管线架构。
  - URL 深链直达（如 `#/opengl?demo=bloom`），方便在笔记或文章中直接引用任意案例。

---

## 课程目录与直达链接

### OpenGL / WebGL2（LearnOpenGL 第 5 章：高级光照）

| 章节 | 名称 | 难度 | 核心知识点 | 在线直达 |
| --- | --- | --- | --- | --- |
| 5.1 | Blinn-Phong 高级光照 | 入门 | 半程向量、镜面高光断层、运动模糊 FBO | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=advanced-lighting) |
| 5.2 | Gamma 校正基础 | 入门 | sRGB 解码、线性空间光照、二次衰减 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=gamma-correction) |
| 5.2.1 | Gamma 集成版 | 入门 | 复用共享 `MotionBlurEffect` | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=gamma-correction-integration) |
| 5.3.1.1 | 阴影贴图：深度缓冲可视化 | 进阶 | 光源视角正交投影、Depth FBO 调试 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=shadow-mapping-depth) |
| 5.3.1.2 | 阴影贴图：基础对比 | 进阶 | 光空间深度对比、阴影痤疮现象 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=shadow-mapping-base) |
| 5.3.1.3 | 阴影贴图：Bias 与 PCF | 进阶 | 动态斜率偏移、过采样处理、3×3 PCF | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=shadow-mapping) |
| 5.3.2.1 | 万向点光源阴影 | 高级 | 6 面深度 Cubemap、线性距离存储 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=point-shadows) |
| 5.3.2.2 | 点光源柔化阴影 (PCF) | 高级 | 20 方向偏移圆盘 PCF、自适应半径 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=point-shadows-soft) |
| 5.4 | 法线贴图与切线空间 | 进阶 | TBN 矩阵、逆转置法线矩阵证明图解 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=normal-mapping) |
| 5.5.1 | 基础视差贴图 | 进阶 | 切线空间高度图 UV 偏移 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=parallax-mapping) |
| 5.5.2 | 陡峭视差贴图 | 进阶 | 自适应多层光线步进 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=steep-parallax-mapping) |
| 5.5.3 | 视差遮蔽贴图 (POM) | 高级 | 相邻层线性插值消除阶梯走样 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=parallax-occlusion-mapping) |
| 5.6 | 高动态范围 (HDR) | 进阶 | RGBA16F 浮点帧缓冲、Exposure 色调映射 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=hdr) |
| 5.7 | Bloom 泛光效果 | 高级 | MRT 亮部提取、分离式乒乓高斯模糊 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=bloom) |
| 5.8.1 | 延迟着色 (G-Buffer) | 高级 | MRT 几何/光照解耦、Web Worker 模型加载 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=deferred-shading) |
| 5.8.2 | 延迟着色：光体积裁剪 | 高级 | 二次衰减半径裁剪优化 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=deferred-shading-volumes) |
| 5.9 | 屏幕空间环境光遮蔽 (SSAO) | 高级 | 64 点半球核、动态 `uNoiseScale`、4×4 模糊 | [打开](https://kyanoboi.github.io/react-vite-webgl/#/opengl?demo=ssao) |

### ArcGIS 3D 自定义 RenderNode

已实现 **2 个**可运行示例（其余 16 个占位目录保留在仓库中，详见 [ROADMAP.md](./ROADMAP.md)）：

- **RadarScan**：屏幕空间深度重建雷达扫描特效（`src/pages/ArcGIS/effects/RadarScan`）
- **TriangleRenderNode**：ArcGIS 5.x `RenderNode` 注入自定义 WebGL2 三角形基础示例（`src/pages/ArcGIS/TriangleRenderNode`）

在线入口：<https://kyanoboi.github.io/react-vite-webgl/#/arcgis>

> 注：ArcGIS 场景需要外网加载在线底图与高程瓦片；离线或受限网络环境下会显示友好提示。

---

## 操作说明

| 操作 | 作用 |
| --- | --- |
| **按住鼠标左键拖拽** | 旋转相机视角（Yaw / Pitch） |
| **`W` `A` `S` `D` 或方向键** | 前后左右移动相机 |
| **鼠标滚轮** | 调整视场角（FOV / 缩放） |
| **`R` 键** | 重置相机到当前课程初始视角 |
| **右上角 `参数调节` 面板** | 实时切换光照模型、阴影、曝光、SSAO、加载内置背包模型等 |
| **右侧 `笔记 / Shader` 抽屉** | 切换原理笔记与实时 GLSL 源码查看/复制 |

---

## 快速开始

### 环境要求

- Node.js 18+（推荐 22 LTS）
- `pnpm` 9+（仓库使用 `pnpm-lock.yaml`）

### 安装与运行

```bash
git clone https://github.com/kyanoboi/react-vite-webgl.git
cd react-vite-webgl

# 安装依赖（postinstall 会自动将 @arcgis/core/assets 拷贝到 public/assets）
pnpm install

# 启动开发服务器
pnpm dev

# 类型检查与代码检查
pnpm typecheck
pnpm lint

# 生产构建与本地预览
pnpm build
pnpm preview
```

### 发布到 GitHub Pages

```bash
pnpm deploy
```

`scripts/deploy-gh-pages.mjs` 会将 `dist/` 推送至 `gh-pages` 分支，绕过 `gh-pages` 包在 Windows 上文件过多导致的 `ENAMETOOLONG` 问题。

---

## 项目结构

```text
src/
├── components/
│   └── AppHeader.tsx              # 顶栏（OpenGL / ArcGIS 切换、语言切换）
├── i18n/
│   └── index.tsx                  # 轻量中英双语 Context
├── pages/
│   ├── OpenGL/
│   │   ├── assets/textures/       # 去重共享纹理（wood.png / toy_box_*.png）
│   │   ├── models/backpack/       # 内置示例 OBJ 模型（原文件保留）
│   │   ├── components/
│   │   │   ├── StudyDrawer.tsx    # 原理笔记 + GLSL 抽屉
│   │   │   └── ShaderCodeViewer.tsx
│   │   ├── utils/
│   │   │   ├── class/             # 共享 Camera / CameraEvent / Shader / MotionBlur / ModelLoad
│   │   │   ├── functions/         # loadTexture / renderCube / renderQuad / initShaders
│   │   │   ├── postprocess/       # 乒乓缓冲后处理管线
│   │   │   ├── work/loadModel.ts  # Web Worker OBJ 零拷贝解析
│   │   │   ├── gui.ts             # lil-gui 统一挂载辅助函数
│   │   │   ├── types.ts           # DemoScene 生命周期类型定义
│   │   │   └── 法线矩阵证明.png
│   │   ├── 5.advanced_lighting/   # 17 个高级光照课程实现
│   │   ├── config.ts              # 课程双语元数据与 Shader 源码单一数据源
│   │   └── index.tsx              # 交互式 WebGL2 学习工作台
│   └── ArcGIS/
│       ├── TriangleRenderNode/    # 已实现：基础自定义 RenderNode
│       ├── effects/RadarScan/     # 已实现：屏幕空间深度雷达扫描
│       ├── effects/*/             # 保留的 16 个待实现占位模块（见 ROADMAP.md）
│       └── index.tsx              # ArcGIS 3D 实验页
├── router/                        # Hash 路由配置
├── index.css                      # 深色实验台设计系统样式
└── main.tsx                       # 应用入口
docs/
└── contributing-new-demo.md       # 如何新增一个 WebGL2 课程案例
ROADMAP.md                         # 规划中的 ArcGIS 特效与后续章节
```

---

## 推荐学习路线

1. **光照与色彩空间**：`5.1 Blinn-Phong` → `5.2 Gamma Correction` → `5.2.1 Integration`
2. **阴影映射专题**：`5.3.1.1 Depth` → `5.3.1.2 Base` → `5.3.1.3 PCF` → `5.3.2.1 Point Shadows` → `5.3.2.2 Soft`
3. **表面细节增强**：`5.4 Normal Mapping` → `5.5.1 Parallax` → `5.5.2 Steep Parallax` → `5.5.3 POM`
4. **HDR 与泛光**：`5.6 HDR` → `5.7 Bloom`
5. **现代多 Pass 管线**：`5.8.1 Deferred Shading` → `5.8.2 Light Volumes` → `5.9 SSAO`

想自己动手新增一个示例？请阅读 [docs/contributing-new-demo.md](./docs/contributing-new-demo.md)。

---

## 致谢 (Acknowledgements)

- 图形学教程来源：[LearnOpenGL](https://learnopengl.com/)（Joey de Vries）
- 内置示例模型：*Survival Guitar Backpack* by **Berk Gedik**（见 [source_attribution.txt](src/pages/OpenGL/models/backpack/source_attribution.txt)）
- 矩阵与 UI 工具：[gl-matrix](https://glmatrix.net/)、[lil-gui](https://lil-gui.georgealways.com/)、[Three.js `OBJLoader`](https://threejs.org/)、[@arcgis/core](https://developers.arcgis.com/javascript/)

## License

[MIT License](./LICENSE) © 2026 kyanoboi
