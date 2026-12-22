import ShaderClass from "@/pages/OpenGL/utils/class/ShaderClass.ts";
import Camera from "@/pages/OpenGL/utils/class/CameraClass.ts";
import { mat4, mat3 } from "gl-matrix";

export { renderQuad } from "./functions/renderQuad";
export { renderCube } from "./functions/renderCube";
export { checkWebGL2Support } from "./functions/checkWebGL2Support";
export { initShaders } from "./functions/initShaders";
export { loadTexture } from "./functions/loadTexture";
export { createDemoGUI } from "./gui";
export type { DemoScene, DemoOptions, DemoConstructor } from "./types";

/**
 * setNormalMatrix
 * 计算模型矩阵左上角 3x3 的逆转置矩阵并传入 shader
 */
export function setNormalMatrix(shader: ShaderClass, model: mat4) {
  const normalMatrix = mat4.create();
  mat4.copy(normalMatrix, model);
  mat4.invert(normalMatrix, normalMatrix);
  mat4.transpose(normalMatrix, normalMatrix);
  shader.setMat3("normalMatrix", mat3.fromMat4(mat3.create(), normalMatrix));
}

/**
 * getProjection
 * 根据画布尺寸和相机 FOV 计算透视投影矩阵
 */
export function getProjection({
  gl,
  camera,
}: {
  gl: WebGL2RenderingContext;
  camera: Camera;
}) {
  const fovy = (camera.Zoom * Math.PI) / 180;
  const width = Math.max(1, gl.canvas.width);
  const height = Math.max(1, gl.canvas.height);
  const aspect = width / height;
  const near = 0.1;
  const far = 100.0;
  return mat4.perspective(mat4.create(), fovy, aspect, near, far);
}

/**
 * syncCanvasSize
 * 根据容器 CSS 尺寸与 devicePixelRatio 同步画布像素缓冲区
 */
export function syncCanvasSize(
  canvas: HTMLCanvasElement,
  gl: WebGL2RenderingContext | null,
): { width: number; height: number; resized: boolean } {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
  const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
  const resized = canvas.width !== width || canvas.height !== height;
  if (resized) {
    canvas.width = width;
    canvas.height = height;
  }
  gl?.viewport(0, 0, width, height);
  return { width, height, resized };
}
