import type { LocalizedText } from "@/i18n";
import type { DemoConstructor } from "./utils/types";
import type { ShaderPassSource } from "./components/ShaderCodeViewer";
import normalMatrixDiagram from "./utils/法线矩阵证明.png";

// Lesson demos
import BlinnPhongDemo from "./5.advanced_lighting/1.advanced_lighting";
import GammaCorrectionDemo from "./5.advanced_lighting/2.gamma_correction";
import GammaCorrectionIntegrationDemo from "./5.advanced_lighting/2.1.gamma_correction_integration";
import ShadowMappingDepthDemo from "./5.advanced_lighting/3.1.1.shadow_mapping_depth";
import ShadowMappingBaseDemo from "./5.advanced_lighting/3.1.2.shadow_mapping_base";
import ShadowMappingDemo from "./5.advanced_lighting/3.1.3.shadow_mapping";
import PointShadowsDemo from "./5.advanced_lighting/3.2.1.point_shadows";
import PointShadowsSoftDemo from "./5.advanced_lighting/3.2.2.point_shadows_soft";
import NormalMappingDemo from "./5.advanced_lighting/4.normal_mapping";
import ParallaxMappingDemo from "./5.advanced_lighting/5.1.parallax_mapping";
import SteepParallaxMappingDemo from "./5.advanced_lighting/5.2.steep_parallax_mapping";
import ParallaxOcclusionMappingDemo from "./5.advanced_lighting/5.3.parallax_occlusion_mapping";
import HDRDemo from "./5.advanced_lighting/6.hdr";
import BloomDemo from "./5.advanced_lighting/7.bloom";
import DeferredShadingDemo from "./5.advanced_lighting/8.1.deferred_shading";
import DeferredShadingVolumesDemo from "./5.advanced_lighting/8.2.deferred_shading_volumes";
import SSAODemo from "./5.advanced_lighting/9.ssao";

// Direct shader sources (single source of truth)
import shader1, {
  shader_motion_blur as shader1Blur,
} from "./5.advanced_lighting/1.advanced_lighting/shader/advanced_lighting";
import shader2 from "./5.advanced_lighting/2.gamma_correction/shader/advanced_lighting";
import shader2_1 from "./5.advanced_lighting/2.1.gamma_correction_integration/shader/gamma_correction_integration";
import shader3_1_1, {
  shader_debug_quad as shader3_1_1Debug,
} from "./5.advanced_lighting/3.1.1.shadow_mapping_depth/shader/shadow_mapping_depth";
import shader3_1_2, {
  shader_shadow_mapping_depth as shader3_1_2Depth,
  shader_debug_quad as shader3_1_2Debug,
} from "./5.advanced_lighting/3.1.2.shadow_mapping_base/shader/shadow_mapping_base";
import shader3_1_3, {
  shader_shadow_mapping_depth as shader3_1_3Depth,
  shader_debug_quad as shader3_1_3Debug,
} from "./5.advanced_lighting/3.1.3.shadow_mapping/shader/shadow_mapping";
import shader3_2_1, {
  shader_point_shadows_depth as shader3_2_1Depth,
} from "./5.advanced_lighting/3.2.1.point_shadows/shader/shadow_mapping";
import shader3_2_2, {
  shader_point_shadows_depth as shader3_2_2Depth,
} from "./5.advanced_lighting/3.2.2.point_shadows_soft/shader/shadow_mapping";
import shader4 from "./5.advanced_lighting/4.normal_mapping/shader/normal_mapping";
import shader5_1 from "./5.advanced_lighting/5.1.parallax_mapping/shader/normal_mapping";
import shader5_2 from "./5.advanced_lighting/5.2.steep_parallax_mapping/shader/normal_mapping";
import shader5_3 from "./5.advanced_lighting/5.3.parallax_occlusion_mapping/shader/normal_mapping";
import shader6, {
  shader_hdr as shader6Hdr,
} from "./5.advanced_lighting/6.hdr/shader/hdr";
import {
  shader_bloom as shader7Bloom,
  shader_bloom_light as shader7Light,
  shader_blur as shader7Blur,
  shader_bloom_final as shader7Final,
} from "./5.advanced_lighting/7.bloom/shader";
import {
  shader_g_buffer as shader8_1GBuf,
  shader_deferred_shading as shader8_1Shade,
  shader_deferred_light_box as shader8_1Box,
  shader_fbo_debug as shader8_1Debug,
} from "./5.advanced_lighting/8.1.deferred_shading/shader";
import {
  shader_g_buffer as shader8_2GBuf,
  shader_deferred_shading as shader8_2Shade,
  shader_deferred_light_box as shader8_2Box,
  shader_fbo_debug as shader8_2Debug,
} from "./5.advanced_lighting/8.2.deferred_shading_volumes/shader";
import {
  shader_ssao_geometry as shader9Geo,
  shader_ssao as shader9SSAO,
  shader_ssao_blur as shader9Blur,
  shader_ssao_lighting as shader9Light,
} from "./5.advanced_lighting/9.ssao/shader";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface LessonDiagram {
  src: string;
  caption: LocalizedText;
}

export interface LessonItem {
  key: string;
  code: string;
  groupId: string;
  groupLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  difficulty: Difficulty;
  summary: LocalizedText;
  keyPoints: LocalizedText[];
  pipeline: LocalizedText[];
  formula?: string;
  controlsHint?: LocalizedText[];
  note?: LocalizedText;
  diagram?: LessonDiagram;
  requiresModel?: boolean;
  referenceUrl: string;
  sourcePath: string;
  Demo: DemoConstructor;
  shaders: ShaderPassSource[];
}

export const DEFAULT_LESSON_KEY = "advanced-lighting";

export const LESSONS: LessonItem[] = [
  {
    key: "advanced-lighting",
    code: "1",
    groupId: "basics",
    groupLabel: { zh: "光照基础", en: "Lighting Basics" },
    title: { zh: "Blinn-Phong 高级光照", en: "Blinn-Phong Lighting" },
    subtitle: { zh: "半程向量与镜面高光", en: "Halfway vector specular" },
    difficulty: "beginner",
    summary: {
      zh: "对比经典 Phong 与 Blinn-Phong 光照模型。在低光泽度与大入射角下，Phong 的反射向量与视线夹角可能超过 90° 导致高光硬切，Blinn-Phong 改用法线与半程向量夹角消除这一瑕疵。",
      en: "Compare Phong and Blinn-Phong shading. At low shininess and grazing angles, Phong cuts off specular highlights harshly when the view-reflect angle exceeds 90°. Blinn-Phong uses the halfway vector to keep highlights smooth.",
    },
    keyPoints: [
      {
        zh: "半程向量 H = normalize(L + V)，计算更简单且夹角始终 ≤ 90°",
        en: "Halfway vector H = normalize(L + V) guarantees angle ≤ 90° and is cheaper to compute.",
      },
      {
        zh: "同等观感下 Blinn-Phong 的 shininess 通常取 Phong 的 2~4 倍",
        en: "Blinn-Phong typically uses a 2–4× higher shininess exponent for similar highlight tightness.",
      },
      {
        zh: "额外集成屏幕空间运动模糊后处理，演示多 Pass FBO 渲染",
        en: "Includes an optional screen-space motion blur pass using a color + depth FBO.",
      },
    ],
    pipeline: [
      {
        zh: "Pass 1：将木地板几何体渲染到离屏颜色/深度 FBO",
        en: "Pass 1: Render floor geometry into an offscreen color + depth FBO.",
      },
      {
        zh: "Pass 2：基于前后帧 VP 矩阵重投影速度向量，执行运动模糊输出到屏幕",
        en: "Pass 2: Reproject depth with prev/curr VP matrices for optional motion blur.",
      },
    ],
    formula: "H = normalize(L + V)\nspec = pow(max(dot(N, H), 0.0), shininess)",
    controlsHint: [
      {
        zh: "切换「Blinn-Phong」复选框，贴近地板观察高光边缘是否出现断层。",
        en: "Toggle 'Blinn-Phong' and look at a grazing angle across the floor to compare specular cutoff.",
      },
      {
        zh: "拖动「模糊强度 / 采样数量」体会速度缓存后处理效果。",
        en: "Adjust motion blur samples and scale while dragging the camera.",
      },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Advanced-Lighting",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/1.advanced_lighting",
    Demo: BlinnPhongDemo,
    shaders: [
      { id: "main", label: "Blinn-Phong", vs: shader1.vs, fs: shader1.fs },
      { id: "blur", label: "Motion Blur", vs: shader1Blur.vs, fs: shader1Blur.fs },
    ],
  },
  {
    key: "gamma-correction",
    code: "2",
    groupId: "gamma",
    groupLabel: { zh: "Gamma 校正", en: "Gamma Correction" },
    title: { zh: "Gamma 校正基础", en: "Gamma Correction" },
    subtitle: { zh: "线性空间光照与衰减", en: "Linear lighting & attenuation" },
    difficulty: "beginner",
    summary: {
      zh: "显示器遵循约 2.2 的非线性伽马曲线，纹理通常也以 sRGB 存储。如果不把纹理转回线性空间做光照计算、最后再做 Gamma 编码，画面中暗部和光源衰减都会显得失真。",
      en: "Displays apply a ~2.2 gamma curve and albedo textures are usually stored in sRGB. Computing lighting directly in sRGB breaks energy conservation and attenuation; decode inputs to linear space and re-encode output.",
    },
    keyPoints: [
      {
        zh: "sRGB 纹理采样可通过 gl.SRGB8_ALPHA8 让硬件自动解码至线性空间",
        en: "Upload albedo textures with gl.SRGB8_ALPHA8 for automatic hardware linear decoding.",
      },
      {
        zh: "在线性空间中应使用更接近物理的二次衰减 1 / d²",
        en: "Use physically accurate quadratic attenuation (1 / d²) when shading in linear space.",
      },
      {
        zh: "片段着色器末尾执行 pow(color, vec3(1.0 / 2.2)) 输出到屏幕",
        en: "Apply gamma encoding pow(color, vec3(1.0 / 2.2)) before writing to the default framebuffer.",
      },
    ],
    pipeline: [
      {
        zh: "将漫反射纹理按 sRGB 或普通 RGBA 上传至 GPU",
        en: "Upload diffuse texture as sRGB (linearized) or raw RGBA.",
      },
      {
        zh: "在 Fragment Shader 中根据开关对比线性与二次衰减",
        en: "Toggle linear vs quadratic attenuation and gamma output encoding.",
      },
    ],
    formula: "linear = pow(srgb, 2.2)\nsrgb_out = pow(linear, 1.0 / 2.2)",
    controlsHint: [
      {
        zh: "反复切换 Gamma 开关，观察多盏点光源叠加处的过渡与亮度。",
        en: "Toggle gamma correction to observe mid-tone brightness and falloff smoothness.",
      },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Gamma-Correction",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/2.gamma_correction",
    Demo: GammaCorrectionDemo,
    shaders: [
      { id: "main", label: "Gamma Lighting", vs: shader2.vs, fs: shader2.fs },
    ],
  },
  {
    key: "gamma-correction-integration",
    code: "2.1",
    groupId: "gamma",
    groupLabel: { zh: "Gamma 校正", en: "Gamma Correction" },
    title: { zh: "Gamma 集成版（共享后处理）", en: "Gamma Integration" },
    subtitle: { zh: "接入统一 MotionBlurEffect", en: "With shared MotionBlurEffect" },
    difficulty: "beginner",
    summary: {
      zh: "将 Gamma 校正与独立封装的 MotionBlurEffect 类整合，展示了如何把单文件的离屏渲染与后处理逻辑拆分为可复用模块。",
      en: "Integrates gamma correction with the shared MotionBlurEffect helper, demonstrating how offscreen post-processing is factored out of individual scenes.",
    },
    keyPoints: [
      {
        zh: "与第 2 课着色逻辑一致，结构上改为复用 utils/class/MotionBlurEffect",
        en: "Same shading math as lesson 2, refactored to reuse utils/class/MotionBlurEffect.",
      },
      {
        zh: "注意：法线/粗糙度等非颜色贴图绝不能用 sRGB 格式解码",
        en: "Note: data maps (normal, roughness, displacement) must never be uploaded as sRGB.",
      },
    ],
    pipeline: [
      { zh: "离屏渲染场景到 MotionBlurEffect FBO", en: "Render scene into MotionBlurEffect FBO." },
      { zh: "执行屏幕空间运动模糊后输出", en: "Apply screen-space motion blur to default framebuffer." },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Gamma-Correction",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/2.1.gamma_correction_integration",
    Demo: GammaCorrectionIntegrationDemo,
    shaders: [
      { id: "main", label: "Gamma Integrated", vs: shader2_1.vs, fs: shader2_1.fs },
    ],
  },
  {
    key: "shadow-mapping-depth",
    code: "3.1.1",
    groupId: "shadows",
    groupLabel: { zh: "阴影映射", en: "Shadow Mapping" },
    title: { zh: "阴影贴图：深度缓冲可视化", en: "Shadow Map Depth Pass" },
    subtitle: { zh: "从光源视角渲染深度图", en: "Render depth from light view" },
    difficulty: "intermediate",
    summary: {
      zh: "阴影映射的第一步：关闭颜色写入，使用正交投影矩阵从平行光视角将整个场景的深度值渲染到一张 Depth Texture，并用调试四边形直接显示在屏幕上。",
      en: "First step of shadow mapping: render scene depth from the directional light's orthographic camera into a depth-only FBO, then visualize it on a fullscreen quad.",
    },
    keyPoints: [
      {
        zh: "FBO 仅挂载 DEPTH_ATTACHMENT 并禁用颜色输出（gl.drawBuffers([gl.NONE])）",
        en: "Attach only DEPTH_ATTACHMENT and disable color draws with gl.drawBuffers([gl.NONE]).",
      },
      {
        zh: "平行光适合正交投影矩阵 mat4.ortho，保证阴影边界平行",
        en: "Directional lights use an orthographic projection so shadow rays stay parallel.",
      },
    ],
    pipeline: [
      { zh: "Pass 1：绑定 depthMapFBO，以光源 VP 矩阵渲染深度", en: "Pass 1: Render scene depth from light space into depthMap." },
      { zh: "Pass 2：用 debugDepthQuad 将深度值输出到灰度屏幕", en: "Pass 2: Sample depthMap onto a fullscreen quad." },
    ],
    formula: "lightSpaceMatrix = ortho(...) * lookAt(lightPos, target, up)",
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/3.1.1.shadow_mapping_depth",
    Demo: ShadowMappingDepthDemo,
    shaders: [
      { id: "depth", label: "Depth Pass", vs: shader3_1_1.vs, fs: shader3_1_1.fs },
      { id: "debug", label: "Debug Quad", vs: shader3_1_1Debug.vs, fs: shader3_1_1Debug.fs },
    ],
  },
  {
    key: "shadow-mapping-base",
    code: "3.1.2",
    groupId: "shadows",
    groupLabel: { zh: "阴影映射", en: "Shadow Mapping" },
    title: { zh: "阴影映射：基础对比", en: "Shadow Mapping Base" },
    subtitle: { zh: "未处理偏移的阴影痤疮", en: "Raw shadow comparison" },
    difficulty: "intermediate",
    summary: {
      zh: "把第 1 步得到的深度图传入主渲染 Pass，在片元着色器中对比片元的光空间深度与阴影贴图采样深度。可直观看到分辨率限制引发的「阴影痤疮（Shadow Acne）」。",
      en: "Compare each fragment's light-space depth against the shadow map. Without bias or PCF, classic shadow acne and jagged edges appear clearly.",
    },
    keyPoints: [
      {
        zh: "将光空间 NDC [-1, 1] 映射到纹理坐标 [0, 1]",
        en: "Transform light-space NDC [-1, 1] into texture coordinates [0, 1].",
      },
      {
        zh: "由于阴影贴图离散采样，倾斜表面容易自我遮挡产生条纹（Acne）",
        en: "Discrete shadow map texels cause self-shadowing striping on sloped surfaces.",
      },
    ],
    pipeline: [
      { zh: "Pass 1：光源视角渲染 depthMap", en: "Pass 1: Render depthMap from light view." },
      { zh: "Pass 2：主视角渲染并查询 depthMap 判断阴影", en: "Pass 2: Render scene and compare depths." },
    ],
    formula: "projCoords = fragPosLightSpace.xyz / fragPosLightSpace.w * 0.5 + 0.5\nshadow = currentDepth > closestDepth ? 1.0 : 0.0",
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/3.1.2.shadow_mapping_base",
    Demo: ShadowMappingBaseDemo,
    shaders: [
      { id: "main", label: "Shadow Base", vs: shader3_1_2.vs, fs: shader3_1_2.fs },
      { id: "depth", label: "Depth Pass", vs: shader3_1_2Depth.vs, fs: shader3_1_2Depth.fs },
      { id: "debug", label: "Debug Quad", vs: shader3_1_2Debug.vs, fs: shader3_1_2Debug.fs },
    ],
  },
  {
    key: "shadow-mapping",
    code: "3.1.3",
    groupId: "shadows",
    groupLabel: { zh: "阴影映射", en: "Shadow Mapping" },
    title: { zh: "阴影映射：Bias 与 PCF 软阴影", en: "Shadow Mapping + PCF" },
    subtitle: { zh: "消除痤疮、过采样与锯齿", en: "Slope bias & PCF filtering" },
    difficulty: "intermediate",
    summary: {
      zh: "完整版平行光阴影：通过基于法线与光照夹角的动态偏移消除 Shadow Acne，处理视锥外过采样，并使用 3×3 PCF（Percentage-Closer Filtering）软化阴影边缘。",
      en: "Complete directional shadow mapping: dynamic slope-scaled bias prevents acne, clamping fixes oversampling beyond the far plane, and 3×3 PCF softens jagged edges.",
    },
    keyPoints: [
      {
        zh: "动态偏移 bias = max(0.05 * (1 - dot(N, L)), 0.005)，缓解悬浮（Peter Panning）",
        en: "Slope-scaled bias reduces both acne and Peter Panning.",
      },
      {
        zh: "3×3 PCF 在周围纹素采样 9 次求平均，得到柔和阴影边界",
        en: "3×3 PCF averages 9 neighboring depth comparisons for softer penumbras.",
      },
      {
        zh: "当 projCoords.z > 1.0 时强制置 shadow = 0，避免远平面外错误阴影",
        en: "Force shadow = 0 when projCoords.z > 1.0 to eliminate dark bands outside the light frustum.",
      },
    ],
    pipeline: [
      { zh: "Pass 1：光源视角渲染 1024×1024+ 深度图", en: "Pass 1: Render light-space depth map." },
      { zh: "Pass 2：主视角 Blinn-Phong + Bias + 3×3 PCF", en: "Pass 2: Shade with dynamic bias and 3×3 PCF." },
    ],
    formula: "bias = max(0.05 * (1.0 - dot(normal, lightDir)), 0.005)",
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/3.1.3.shadow_mapping",
    Demo: ShadowMappingDemo,
    shaders: [
      { id: "main", label: "Shadow + PCF", vs: shader3_1_3.vs, fs: shader3_1_3.fs },
      { id: "depth", label: "Depth Pass", vs: shader3_1_3Depth.vs, fs: shader3_1_3Depth.fs },
      { id: "debug", label: "Debug Quad", vs: shader3_1_3Debug.vs, fs: shader3_1_3Debug.fs },
    ],
  },
  {
    key: "point-shadows",
    code: "3.2.1",
    groupId: "shadows",
    groupLabel: { zh: "阴影映射", en: "Shadow Mapping" },
    title: { zh: "万向点光源阴影", en: "Point Shadows (Cubemap)" },
    subtitle: { zh: "6 面立方体深度贴图", en: "6-face depth cubemap" },
    difficulty: "advanced",
    summary: {
      zh: "点光源向全方向发光，需要用 6 个透视相机分别渲染立方体贴图的 6 个面。由于 WebGL2 没有原生几何着色器，这里在 CPU 侧逐面循环渲染线性距离深度。",
      en: "Point lights emit in all directions and require a depth cubemap. Without geometry shaders in WebGL2, we loop over the 6 cube faces and store linear light-to-fragment distance.",
    },
    keyPoints: [
      {
        zh: "存储线性距离 length(FragPos - lightPos) / far_plane，简化比较逻辑",
        en: "Store normalized linear distance length(FragPos - lightPos) / far_plane.",
      },
      {
        zh: "采样时直接使用世界空间向量 fragToLight 查询 samplerCube",
        en: "Sample the cubemap directly using the fragToLight direction vector.",
      },
    ],
    pipeline: [
      { zh: "Pass 1：循环绑定 Cubemap 6 个面渲染深度", en: "Pass 1: Render linear depth to all 6 cubemap faces." },
      { zh: "Pass 2：使用 fragToLight 向量采样深度对比阴影", en: "Pass 2: Sample depth cubemap for omnidirectional shadows." },
    ],
    formula: "closestDepth = texture(depthMap, fragToLight).r * far_plane",
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Shadows/Point-Shadows",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/3.2.1.point_shadows",
    Demo: PointShadowsDemo,
    shaders: [
      { id: "main", label: "Point Shadows", vs: shader3_2_1.vs, fs: shader3_2_1.fs },
      { id: "depth", label: "Cubemap Depth", vs: shader3_2_1Depth.vs, fs: shader3_2_1Depth.fs },
    ],
  },
  {
    key: "point-shadows-soft",
    code: "3.2.2",
    groupId: "shadows",
    groupLabel: { zh: "阴影映射", en: "Shadow Mapping" },
    title: { zh: "点光源柔化阴影 (PCF)", en: "Soft Point Shadows" },
    subtitle: { zh: "20 方向偏移圆盘采样", en: "20-sample offset disk PCF" },
    difficulty: "advanced",
    summary: {
      zh: "相比 3D 立方体全网格采样，使用精心分布的 20 个偏移方向向量（Sample Offset Directions）并随观察距离动态缩放 diskRadius，能以更低开销获得柔和点光源阴影。",
      en: "Replaces expensive 3D grid sampling with 20 carefully distributed offset directions and a view-distance-scaled disk radius for smooth, efficient soft shadows.",
    },
    keyPoints: [
      {
        zh: "diskRadius = (1 + viewDistance / far_plane) / 25，远处阴影更柔和",
        en: "diskRadius scales with view distance so distant shadows soften naturally.",
      },
      {
        zh: "20 次采样兼顾质量与 WebGL2 帧率",
        en: "20 offset samples balance penumbra smoothness and frame cost.",
      },
    ],
    pipeline: [
      { zh: "Pass 1：生成 6 面线性深度 Cubemap", en: "Pass 1: Render 6-face linear depth cubemap." },
      { zh: "Pass 2：20 方向偏移 PCF 平均遮挡率", en: "Pass 2: Accumulate 20-sample PCF occlusion." },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Shadows/Point-Shadows",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/3.2.2.point_shadows_soft",
    Demo: PointShadowsSoftDemo,
    shaders: [
      { id: "main", label: "Soft Point Shadows", vs: shader3_2_2.vs, fs: shader3_2_2.fs },
      { id: "depth", label: "Cubemap Depth", vs: shader3_2_2Depth.vs, fs: shader3_2_2Depth.fs },
    ],
  },
  {
    key: "normal-mapping",
    code: "4",
    groupId: "surface",
    groupLabel: { zh: "表面细节", en: "Surface Detail" },
    title: { zh: "法线贴图与切线空间", en: "Normal Mapping & TBN" },
    subtitle: { zh: "用贴图伪造凹凸光照", en: "Tangent-space bump detail" },
    difficulty: "intermediate",
    summary: {
      zh: "不增加任何三角面，而是从法线贴图逐像素读取切线空间法线，配合由顶点位置与 UV 计算出的 TBN 矩阵，让平面砖墙呈现丰富的立体光照凹凸。",
      en: "Adds rich surface relief to flat geometry by storing perturbed normals in tangent space and transforming lighting vectors through the per-triangle TBN matrix.",
    },
    keyPoints: [
      {
        zh: "在顶点着色器中将光源/相机/片元位置转到切线空间，减少片元着色器矩阵乘法",
        en: "Transform light, view, and fragment positions into tangent space in the vertex shader.",
      },
      {
        zh: "非等比缩放时，法线必须乘以模型矩阵的逆转置矩阵（Normal Matrix）",
        en: "Non-uniform scaling requires transforming normals by the inverse-transpose normal matrix.",
      },
    ],
    pipeline: [
      { zh: "CPU 计算四边形每个三角形的 Tangent 与 Bitangent", en: "Compute triangle tangent and bitangent vectors on CPU." },
      { zh: "Vertex Shader 构建 TBN 矩阵并转至切线空间", en: "Build TBN matrix and transform vectors in vertex shader." },
      { zh: "Fragment Shader 解码法线贴图 [0,1] → [-1,1] 计算光照", en: "Decode normal map from [0,1] to [-1,1] for shading." },
    ],
    formula: "normal = normalize(texture(normalMap, uv).rgb * 2.0 - 1.0)\nNormalMatrix = transpose(inverse(mat3(model)))",
    diagram: {
      src: normalMatrixDiagram,
      caption: {
        zh: "附：法线矩阵（逆转置矩阵）推导手稿（src/pages/OpenGL/utils/法线矩阵证明.png）",
        en: "Derivation proof for the inverse-transpose normal matrix (included in repo utils).",
      },
    },
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Normal-Mapping",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/4.normal_mapping",
    Demo: NormalMappingDemo,
    shaders: [
      { id: "main", label: "Normal Mapping", vs: shader4.vs, fs: shader4.fs },
    ],
  },
  {
    key: "parallax-mapping",
    code: "5.1",
    groupId: "parallax",
    groupLabel: { zh: "视差贴图", en: "Parallax Mapping" },
    title: { zh: "基础视差贴图", en: "Parallax Mapping" },
    subtitle: { zh: "根据高度图偏移 UV 坐标", en: "Height-based UV offset" },
    difficulty: "intermediate",
    summary: {
      zh: "法线贴图只能模拟光线反射方向，缺少「近高远低」的遮挡感。视差贴图利用高度/深度贴图沿视线方向在切线空间中偏移纹理坐标，制造真实凹陷感。",
      en: "Extends normal mapping with perceived depth by shifting texture coordinates along the tangent-space view vector proportional to the sampled height/depth value.",
    },
    keyPoints: [
      {
        zh: "UV 偏移量 p = viewDir.xy / viewDir.z * (height * height_scale)",
        en: "Offset UV by viewDir.xy / viewDir.z * (height * height_scale).",
      },
      {
        zh: "陡峭视角或过大的 height_scale 下容易出现采样拉伸和失真",
        en: "Large height scales or grazing angles cause visible warping with a single sample.",
      },
    ],
    pipeline: [
      { zh: "在切线空间采样高度图计算偏移后的 texCoords", en: "Sample displacement map to compute shifted texCoords." },
      { zh: "若越界则 discard，否则用偏移后的 UV 采样漫反射与法线", en: "Discard out-of-range UVs, then sample diffuse and normal maps." },
    ],
    formula: "vec2 p = viewDir.xy / viewDir.z * (height * heightScale);\nvec2 uv = texCoords - p;",
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Parallax-Mapping",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/5.1.parallax_mapping",
    Demo: ParallaxMappingDemo,
    shaders: [
      { id: "main", label: "Parallax Mapping", vs: shader5_1.vs, fs: shader5_1.fs },
    ],
  },
  {
    key: "steep-parallax-mapping",
    code: "5.2",
    groupId: "parallax",
    groupLabel: { zh: "视差贴图", en: "Parallax Mapping" },
    title: { zh: "陡峭视差贴图", en: "Steep Parallax Mapping" },
    subtitle: { zh: "多层光线步进深度搜索", en: "Multi-layer ray marching" },
    difficulty: "intermediate",
    summary: {
      zh: "将深度范围 [0, 1] 划分为多个等距层（随视角自适应增加层数），沿视线逐层步进查找第一个穿透高度场的交点，大幅提升大深度凹凸的准确度。",
      en: "Marches through multiple depth layers (more layers at grazing angles) along the view ray to find the first intersection with the height field.",
    },
    keyPoints: [
      {
        zh: "用 mix(maxLayers, minLayers, abs(dot(vec3(0,0,1), viewDir))) 自适应层数",
        en: "Adapt layer count based on viewing angle to balance quality and speed.",
      },
      {
        zh: "仍会出现层与层之间的轻微「阶梯断层（Stepping）」",
        en: "Discrete layers can still produce visible stair-stepping artifacts.",
      },
    ],
    pipeline: [
      { zh: "根据视角动态计算分层数 numLayers", en: "Compute adaptive layer count from view angle." },
      { zh: "沿视线步进直至 currentLayerDepth >= currentDepthMapValue", en: "Step until layer depth exceeds sampled depth." },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Parallax-Mapping",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/5.2.steep_parallax_mapping",
    Demo: SteepParallaxMappingDemo,
    shaders: [
      { id: "main", label: "Steep Parallax", vs: shader5_2.vs, fs: shader5_2.fs },
    ],
  },
  {
    key: "parallax-occlusion-mapping",
    code: "5.3",
    groupId: "parallax",
    groupLabel: { zh: "视差贴图", en: "Parallax Mapping" },
    title: { zh: "视差遮蔽贴图 (POM)", en: "Parallax Occlusion Mapping" },
    subtitle: { zh: "相邻两层线性插值消除阶梯", en: "Interpolated layer intersection" },
    difficulty: "advanced",
    summary: {
      zh: "在陡峭视差找到的交点层与前一层之间进行线性插值，逼近真实的表面交点 UV，显著消除阶梯走样。",
      en: "Linearly interpolates between the ray-march hit layer and the previous layer to approximate the exact height-field intersection, eliminating stair-stepping.",
    },
    keyPoints: [
      {
        zh: "记录交点前后两层的 depth 差值，计算权重 weight 插值 UV",
        en: "Compute interpolation weight from depth deltas before and after crossing.",
      },
      {
        zh: "是游戏引擎中最常见的轻量级表面位移伪装技术之一",
        en: "Widely used in real-time games for affordable micro-displacement relief.",
      },
    ],
    pipeline: [
      { zh: "执行陡峭视差步进找到穿透点", en: "Run steep parallax ray march." },
      { zh: "对 prevTexCoords 和 currentTexCoords 做线性插值", en: "Interpolate prevTexCoords and currentTexCoords by depth deltas." },
    ],
    formula: "weight = afterDepth / (afterDepth - beforeDepth)\nfinalUV = prevUV * weight + currentUV * (1.0 - weight)",
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Parallax-Mapping",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/5.3.parallax_occlusion_mapping",
    Demo: ParallaxOcclusionMappingDemo,
    shaders: [
      { id: "main", label: "Parallax Occlusion", vs: shader5_3.vs, fs: shader5_3.fs },
    ],
  },
  {
    key: "hdr",
    code: "6",
    groupId: "hdr-bloom",
    groupLabel: { zh: "HDR 与泛光", en: "HDR & Bloom" },
    title: { zh: "高动态范围 (HDR)", en: "High Dynamic Range (HDR)" },
    subtitle: { zh: "浮点帧缓冲与色调映射", en: "Floating-point FBO & tone mapping" },
    difficulty: "intermediate",
    summary: {
      zh: "先将光照渲染到 RGBA16F 浮点帧缓冲，保留超过 1.0 的高亮细节；最后通过 Reinhard 或曝光（Exposure）色调映射压缩回 [0, 1] 并执行 Gamma 校正。",
      en: "Render lighting into an RGBA16F floating-point framebuffer so brightness values exceed 1.0 without clipping, then tone-map back into [0, 1] with Reinhard or Exposure curves.",
    },
    keyPoints: [
      {
        zh: "普通 8 位缓冲会直接截断 > 1.0 的亮度，导致过曝死白",
        en: "Standard 8-bit framebuffers clamp brightness above 1.0, losing highlight detail.",
      },
      {
        zh: "Exposure 色调映射：mapped = vec3(1.0) - exp(-hdrColor * exposure)",
        en: "Exposure tone mapping gives intuitive camera-like brightness control.",
      },
    ],
    pipeline: [
      { zh: "Pass 1：长隧道场景渲染到 RGBA16F 浮点 FBO", en: "Pass 1: Render lit tunnel into RGBA16F FBO." },
      { zh: "Pass 2：全屏四边形执行 Tone Mapping + Gamma 校正", en: "Pass 2: Apply tone mapping and gamma correction on a quad." },
    ],
    formula: "mapped = vec3(1.0) - exp(-hdrColor * exposure)",
    controlsHint: [
      {
        zh: "拖动 exposure（曝光值）滑块，感受亮部细节如何被保留而不死白。",
        en: "Adjust exposure to watch bright lights and dark tunnel corners stay readable.",
      },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/HDR",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/6.hdr",
    Demo: HDRDemo,
    shaders: [
      { id: "scene", label: "HDR Lighting", vs: shader6.vs, fs: shader6.fs },
      { id: "tonemap", label: "Tone Mapping", vs: shader6Hdr.vs, fs: shader6Hdr.fs },
    ],
  },
  {
    key: "bloom",
    code: "7",
    groupId: "hdr-bloom",
    groupLabel: { zh: "HDR 与泛光", en: "HDR & Bloom" },
    title: { zh: "Bloom 泛光效果", en: "Bloom" },
    subtitle: { zh: "MRT 亮部提取 + 乒乓高斯模糊", en: "MRT bright pass + ping-pong blur" },
    difficulty: "advanced",
    summary: {
      zh: "利用多渲染目标（MRT）同时输出正常 HDR 颜色与超过阈值的亮部贴图，再通过两个 FBO 交替进行水平/垂直分离高斯模糊，最终与原图相加做色调映射。",
      en: "Uses Multiple Render Targets (MRT) to output both the HDR scene and extracted bright regions, blurs bright regions via separable ping-pong Gaussian passes, and composites them together.",
    },
    keyPoints: [
      {
        zh: "分离高斯模糊将 O(N²) 采样复杂度降为 O(2N)",
        en: "Separable horizontal + vertical Gaussian blur reduces cost from O(N²) to O(2N).",
      },
      {
        zh: "使用 luminance 点积 dot(color, vec3(0.2126, 0.7152, 0.0722)) 提取高亮",
        en: "Extract highlights using perceptual luminance dot(color, vec3(0.2126, 0.7152, 0.0722)).",
      },
    ],
    pipeline: [
      { zh: "Pass 1 (MRT)：输出 sceneColor 与 brightColor", en: "Pass 1 (MRT): Write sceneColor and brightColor attachments." },
      { zh: "Pass 2：乒乓 FBO 多次水平/垂直高斯模糊", en: "Pass 2: Ping-pong horizontal and vertical Gaussian blur." },
      { zh: "Pass 3：原图 + 模糊亮部相加，Tone Mapping + Gamma", en: "Pass 3: Additive blend, tone mapping, and gamma encoding." },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Bloom",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/7.bloom",
    Demo: BloomDemo,
    shaders: [
      { id: "bloom", label: "Scene (MRT)", vs: shader7Bloom.vs, fs: shader7Bloom.fs },
      { id: "light", label: "Light Box", vs: shader7Light.vs, fs: shader7Light.fs },
      { id: "blur", label: "Gaussian Blur", vs: shader7Blur.vs, fs: shader7Blur.fs },
      { id: "final", label: "Bloom Final", vs: shader7Final.vs, fs: shader7Final.fs },
    ],
  },
  {
    key: "deferred-shading",
    code: "8.1",
    groupId: "deferred",
    groupLabel: { zh: "延迟渲染", en: "Deferred Shading" },
    title: { zh: "延迟着色 (G-Buffer)", en: "Deferred Shading" },
    subtitle: { zh: "几何与光照解耦支持大量光源", en: "Decoupled geometry & lighting" },
    difficulty: "advanced",
    summary: {
      zh: "先将场景几何信息（位置、法线、漫反射+高光）写入 G-Buffer 多张纹理，再在屏幕空间遍历所有光源只对可见像素计算光照，大幅降低多光源场景的重复计算。",
      en: "Writes world position, normal, and albedo+specular into a G-Buffer first, then shades only visible screen pixels across many lights in a single fullscreen pass.",
    },
    keyPoints: [
      {
        zh: "时间复杂度从 O(Objects × Lights) 降低到 O(Objects + Pixels × Lights)",
        en: "Decouples geometry from lights: O(Objects + Pixels × Lights).",
      },
      {
        zh: "点击右上角「加载内置背包模型」即可直接通过 Web Worker 加载示例 OBJ",
        en: "Click 'Load Sample Backpack' in Parameters to load the built-in OBJ via Web Worker.",
      },
    ],
    pipeline: [
      { zh: "Pass 1 (Geometry)：MRT 写入 gPosition / gNormal / gAlbedoSpec", en: "Pass 1 (Geometry): Write gPosition, gNormal, gAlbedoSpec." },
      { zh: "Pass 2 (Lighting)：全屏四边形遍历 32 盏点光源着色", en: "Pass 2 (Lighting): Shade 32 point lights in screen space." },
      { zh: "Pass 3 (Forward)：复制深度缓冲并前向绘制光源立方体", en: "Pass 3 (Forward): Blit depth and draw light indicator cubes." },
    ],
    requiresModel: true,
    controlsHint: [
      {
        zh: "本课已内置背包示例模型，点击右上角「加载内置背包模型」即可一键体验。",
        en: "Click 'Load Sample Backpack' in the top-right panel to inspect the 3D scene immediately.",
      },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Deferred-Shading",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/8.1.deferred_shading",
    Demo: DeferredShadingDemo,
    shaders: [
      { id: "gbuf", label: "G-Buffer", vs: shader8_1GBuf.vs, fs: shader8_1GBuf.fs },
      { id: "shade", label: "Deferred Light", vs: shader8_1Shade.vs, fs: shader8_1Shade.fs },
      { id: "box", label: "Light Box", vs: shader8_1Box.vs, fs: shader8_1Box.fs },
      { id: "debug", label: "FBO Debug", vs: shader8_1Debug.vs, fs: shader8_1Debug.fs },
    ],
  },
  {
    key: "deferred-shading-volumes",
    code: "8.2",
    groupId: "deferred",
    groupLabel: { zh: "延迟渲染", en: "Deferred Shading" },
    title: { zh: "延迟着色：光体积裁剪", en: "Deferred Light Volumes" },
    subtitle: { zh: "按衰减半径限定光源影响范围", en: "Radius-bounded light attenuation" },
    difficulty: "advanced",
    summary: {
      zh: "根据点光源衰减公式反解出最小亮度阈值对应的半径 Radius，在延迟光照阶段跳过超出半径的像素，进一步减少大规模光源的片元计算开销。",
      en: "Solves the quadratic attenuation equation for an effective cutoff radius per light so fragments outside a light volume are skipped early.",
    },
    keyPoints: [
      {
        zh: "通过一元二次方程求解光照衰减到阈值（如 5/256）时的最大半径",
        en: "Compute each light's effective radius from the quadratic attenuation curve.",
      },
      {
        zh: "点击右上角「加载内置背包模型」即可观察多点光源照明效果",
        en: "Load the built-in backpack model from the Parameters panel to view multi-light shading.",
      },
    ],
    pipeline: [
      { zh: "Pass 1 (Geometry)：填充 G-Buffer MRT 纹理", en: "Pass 1 (Geometry): Populate G-Buffer attachments." },
      { zh: "Pass 2 (Lighting)：仅累加距离 < light.Radius 的光源", en: "Pass 2 (Lighting): Skip lights whose radius doesn't cover the pixel." },
      { zh: "Pass 3 (Forward)：复制深度并绘制光源方块", en: "Pass 3 (Forward): Blit depth and render light cubes." },
    ],
    requiresModel: true,
    controlsHint: [
      {
        zh: "点击右上角「加载内置背包模型」或上传任意本地 .obj 模型。",
        en: "Click 'Load Sample Backpack' or upload your own .obj file.",
      },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/Deferred-Shading",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/8.2.deferred_shading_volumes",
    Demo: DeferredShadingVolumesDemo,
    shaders: [
      { id: "gbuf", label: "G-Buffer", vs: shader8_2GBuf.vs, fs: shader8_2GBuf.fs },
      { id: "shade", label: "Light Volumes", vs: shader8_2Shade.vs, fs: shader8_2Shade.fs },
      { id: "box", label: "Light Box", vs: shader8_2Box.vs, fs: shader8_2Box.fs },
      { id: "debug", label: "FBO Debug", vs: shader8_2Debug.vs, fs: shader8_2Debug.fs },
    ],
  },
  {
    key: "ssao",
    code: "9",
    groupId: "ssao",
    groupLabel: { zh: "环境光遮蔽", en: "Ambient Occlusion" },
    title: { zh: "屏幕空间环境光遮蔽 (SSAO)", en: "SSAO" },
    subtitle: { zh: "半球采样核 + 旋转噪声 + 模糊", en: "Hemisphere kernel & blur" },
    difficulty: "advanced",
    summary: {
      zh: "在观察空间的 G-Buffer 中，沿每个片元法线方向构建随机旋转的切线空间半球采样核（64 点），统计被邻近几何体遮挡的比例并做 4×4 模糊去噪，为凹槽与角落增添自然接触阴影。",
      en: "Generates a 64-sample view-space hemisphere kernel rotated by a 4×4 noise texture to estimate local occlusion from the G-Buffer, blurs away noise, and multiplies the ambient term.",
    },
    keyPoints: [
      {
        zh: "采样核呈加速插值分布，更密集地靠近原点增强接触阴影细节",
        en: "Accelerating lerp clusters samples closer to the origin for tighter contact occlusion.",
      },
      {
        zh: "已修复 uNoiseScale 硬编码，窗口缩放时噪声平铺比例保持正确",
        en: "Uses a dynamic uNoiseScale uniform so noise tiling stays exact across resizes.",
      },
      {
        zh: "rangeCheck 防止远背景物体在前景边缘产生错误暗边",
        en: "Range checking prevents distant geometry from causing false halos.",
      },
    ],
    pipeline: [
      { zh: "Pass 1 (Geometry)：观察空间位置/法线/颜色写入 G-Buffer", en: "Pass 1 (Geometry): Write view-space position, normal, and albedo." },
      { zh: "Pass 2 (SSAO)：64 点半球核采样计算原始遮蔽因子", en: "Pass 2 (SSAO): 64-sample hemisphere occlusion test." },
      { zh: "Pass 3 (Blur)：4×4 均值模糊消除噪声纹样", en: "Pass 3 (Blur): 4×4 blur removes high-frequency noise." },
      { zh: "Pass 4 (Lighting)：将 SSAO 因子乘入环境光完成合成", en: "Pass 4 (Lighting): Modulate ambient lighting with blurred AO." },
    ],
    formula: "occlusion = 1.0 - (sum(occluded * rangeCheck) / 64.0)\nocclusion = pow(occlusion, ssaoStrength)",
    requiresModel: true,
    controlsHint: [
      {
        zh: "先点击「加载内置背包模型」，再切换「开启 SSAO」与「SSAO 强度」直观对比凹槽阴影。",
        en: "Load the built-in backpack first, then toggle SSAO and drag SSAO Strength to compare creases.",
      },
    ],
    referenceUrl: "https://learnopengl.com/Advanced-Lighting/SSAO",
    sourcePath: "src/pages/OpenGL/5.advanced_lighting/9.ssao",
    Demo: SSAODemo,
    shaders: [
      { id: "geo", label: "G-Buffer (View)", vs: shader9Geo.vs, fs: shader9Geo.fs },
      { id: "ssao", label: "SSAO Kernel", vs: shader9SSAO.vs, fs: shader9SSAO.fs },
      { id: "blur", label: "SSAO Blur", vs: shader9Blur.vs, fs: shader9Blur.fs },
      { id: "light", label: "SSAO Lighting", vs: shader9Light.vs, fs: shader9Light.fs },
    ],
  },
];

export const LESSON_MAP: Record<string, LessonItem> = Object.fromEntries(
  LESSONS.map((lesson) => [lesson.key, lesson]),
);

export const LESSON_GROUPS = LESSONS.reduce<
  Array<{ groupId: string; label: LocalizedText; items: LessonItem[] }>
>((groups, lesson) => {
  const existing = groups.find((g) => g.groupId === lesson.groupId);
  if (existing) {
    existing.items.push(lesson);
  } else {
    groups.push({
      groupId: lesson.groupId,
      label: lesson.groupLabel,
      items: [lesson],
    });
  }
  return groups;
}, []);
