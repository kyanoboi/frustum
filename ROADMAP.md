# Roadmap / 开发路线图

本文件记录仓库中**已保留但尚未实现**的模块与后续学习拓展计划。  
This document tracks planned modules kept in the repository and future learning expansions.

---

## ArcGIS 3D Effects（16 个待实现占位模块 / 16 Planned Stubs）

以下目录当前位于 `src/pages/ArcGIS/effects/`，仅包含方案说明与 `export default null;` 占位导出，已从默认可运行切换列表折叠归类，欢迎按方案贡献实现：

| 模块 / Module | 路径 / Path | 简介 (中文 / EN) | 状态 |
| --- | --- | --- | --- |
| `AlertPulse` | `src/pages/ArcGIS/effects/AlertPulse` | 告警脉冲圈 / Concentric alert pulse ring | TODO |
| `CityGlow` | `src/pages/ArcGIS/effects/CityGlow` | 城市辉光 / Urban building glow | TODO |
| `DayNight` | `src/pages/ArcGIS/effects/DayNight` | 昼夜交替 / Day-night lighting cycle | TODO |
| `ElectricFence` | `src/pages/ArcGIS/effects/ElectricFence` | 电子围栏 / Animated energy fence wall | TODO |
| `FloodSimulation` | `src/pages/ArcGIS/effects/FloodSimulation` | 洪水淹没模拟 / Rising water flood simulation | TODO |
| `FlyLine` | `src/pages/ArcGIS/effects/FlyLine` | 3D 飞线 / Animated arc fly lines | TODO |
| `GasDiffusion` | `src/pages/ArcGIS/effects/GasDiffusion` | 气体扩散 / Volumetric gas plume diffusion | TODO |
| `Heatmap3D` | `src/pages/ArcGIS/effects/Heatmap3D` | 3D 热力图 / 3D terrain heatmap surface | TODO |
| `PathTrail` | `src/pages/ArcGIS/effects/PathTrail` | 动态轨迹 / Moving path trail ribbon | TODO |
| `TrafficFlow` | `src/pages/ArcGIS/effects/TrafficFlow` | 交通流粒子 / Animated traffic flow lines | TODO |
| `UndergroundPipe` | `src/pages/ArcGIS/effects/UndergroundPipe` | 地下管网透视 / Underground pipeline X-ray | TODO |
| `WaterRipple` | `src/pages/ArcGIS/effects/WaterRipple` | 水面波纹 / Procedural water ripple shader | TODO |
| `WeatherParticles` | `src/pages/ArcGIS/effects/WeatherParticles` | 天气粒子 / Rain & snow particle system | TODO |
| `postprocess/Bloom` | `src/pages/ArcGIS/effects/postprocess/Bloom` | 后处理泛光 / SceneView post-process Bloom | TODO |
| `postprocess/DOF` | `src/pages/ArcGIS/effects/postprocess/DOF` | 后处理景深 / SceneView depth-of-field | TODO |
| `postprocess/GodRays` | `src/pages/ArcGIS/effects/postprocess/GodRays` | 后处理丁达尔光 / Volumetric god rays | TODO |

---

## WebGL2 后续课程计划 / Future WebGL2 Topics

- [ ] **LearnOpenGL Ch.6 — PBR**：Cook-Torrance BRDF、金属度/粗糙度工作流、IBL（Irradiance / Prefilter / BRDF LUT）
- [ ] **G-Buffer 调试视图**：在 8.1 / 8.2 / 9 课中支持一键切换查看 `gPosition` / `gNormal` / `gAlbedoSpec` / `SSAO` 单通道缓冲
- [x] **参数中英同步细化**：已将全部 17 课的 `lil-gui` 参数标签接入 `options?.lang` 双语判断
- [ ] **内置低模/程序化几何体选项**：在 8.1 / 8.2 / 9 中提供轻量化球体/立方体阵列选项，便于低带宽或移动端快速对比
- [ ] **单元测试**：为矩阵工具与课程配置数据结构补充基础测试
