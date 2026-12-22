# Contributing to Glint / 参与共建

感谢你关注 **Glint**！欢迎任何能帮助他人更直观理解 Web3D 的改进、新示例与文档补充。  
Thank you for checking out **Glint**! Contributions that make Web3D clearer, faster, or more inspiring are always welcome.

---

## 可以贡献的方向 / Ways to Contribute

- **新增实验 / Add an experiment**：PBR、IBL、WebGPU、Three.js、自定义 Shader 或 [ROADMAP.md](./ROADMAP.md) 中的三维地理特效（见 [docs/contributing-new-demo.md](./docs/contributing-new-demo.md)）。
- **打磨现有案例 / Refine existing demos**：优化渲染效果、性能、边界情况或补充可视化调试视图。
- **完善笔记与翻译 / Notes & translations**：补充公式推导、图解、Shader 注释，或完善中英双语表达。
- **修复问题 / Bug fixes**：报告或修复渲染异常、交互问题、样式与兼容性问题。

---

## 提交流程 / Workflow

1. Fork 本仓库并从 `main` 创建分支（如 `feat/pbr-demo`、`fix/shadow-bias`、`docs/ssao-note`）。
2. 本地验证通过：
   ```bash
   pnpm install
   pnpm typecheck
   pnpm lint
   pnpm build
   ```
3. 提交 PR 到 `main` 分支，简要说明改动内容与截图/录屏（若涉及视觉变化）。

> 小提醒 / Note：请尽量复用 `src/pages/OpenGL/utils/` 与共享纹理资源，避免重复拷贝工具类或大体积二进制文件。
