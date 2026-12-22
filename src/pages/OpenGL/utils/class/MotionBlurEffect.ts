import ShaderClass from "./ShaderClass.ts";
import { mat4 } from "gl-matrix";

/**
 * 共享屏幕空间运动模糊效果类 (MotionBlurEffect)
 * 负责管理离屏渲染 FBO、颜色/深度纹理以及速度重投影模糊 Pass
 */
export default class MotionBlurEffect {
  private gl: WebGL2RenderingContext;
  private motionBlurShader: ShaderClass;
  private quadVAO: WebGLVertexArrayObject;
  private quadVBO: WebGLBuffer;

  private sceneFramebuffer: WebGLFramebuffer;
  private sceneColorTexture: WebGLTexture;
  private sceneDepthTexture: WebGLTexture;

  private width: number;
  private height: number;

  private prevViewProjMatrix: mat4 = mat4.create();
  private currViewProjMatrix: mat4 = mat4.create();

  enabled: boolean = true;
  blurSamples: number = 8;
  blurScale: number = 0.8;

  constructor(gl: WebGL2RenderingContext, canvas: HTMLCanvasElement) {
    this.gl = gl;
    this.width = Math.max(1, canvas.width);
    this.height = Math.max(1, canvas.height);
    this.motionBlurShader = new ShaderClass(this.gl, shader_motion_blur);

    const { vao, vbo } = this.initVertexBuffers();
    this.quadVAO = vao;
    this.quadVBO = vbo;

    const framebuffers = this.initFramebuffers(this.width, this.height);
    this.sceneFramebuffer = framebuffers.sceneFramebuffer;
    this.sceneColorTexture = framebuffers.sceneColorTexture;
    this.sceneDepthTexture = framebuffers.sceneDepthTexture;
  }

  private initFramebuffers(width: number, height: number) {
    const gl = this.gl;
    const sceneFramebuffer = gl.createFramebuffer()!;
    const sceneColorTexture = this.createColorTexture(width, height);
    const sceneDepthTexture = this.createDepthTexture(width, height);

    gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFramebuffer);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      sceneColorTexture,
      0,
    );
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.DEPTH_ATTACHMENT,
      gl.TEXTURE_2D,
      sceneDepthTexture,
      0,
    );
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    return {
      sceneFramebuffer,
      sceneColorTexture,
      sceneDepthTexture,
    };
  }

  private initVertexBuffers() {
    const gl = this.gl;
    // prettier-ignore
    const quadVertices = new Float32Array([
      // positions   // texCoords
      -1.0,  1.0,  0.0, 1.0,
      -1.0, -1.0,  0.0, 0.0,
       1.0, -1.0,  1.0, 0.0,

      -1.0,  1.0,  0.0, 1.0,
       1.0, -1.0,  1.0, 0.0,
       1.0,  1.0,  1.0, 1.0
    ]);

    const FSIZE = Float32Array.BYTES_PER_ELEMENT;
    const vbo = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, quadVertices, gl.STATIC_DRAW);

    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 4 * FSIZE, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 4 * FSIZE, 2 * FSIZE);
    gl.bindVertexArray(null);

    return { vao, vbo };
  }

  private createColorTexture(width: number, height: number): WebGLTexture {
    const gl = this.gl;
    const texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      width,
      height,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      null,
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  }

  private createDepthTexture(width: number, height: number): WebGLTexture {
    const gl = this.gl;
    const texture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.DEPTH_COMPONENT24,
      width,
      height,
      0,
      gl.DEPTH_COMPONENT,
      gl.UNSIGNED_INT,
      null,
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  }

  resize(width: number, height: number) {
    const nextW = Math.max(1, Math.floor(width));
    const nextH = Math.max(1, Math.floor(height));
    if (nextW === this.width && nextH === this.height) return;
    this.width = nextW;
    this.height = nextH;

    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, this.sceneColorTexture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      nextW,
      nextH,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      null,
    );
    gl.bindTexture(gl.TEXTURE_2D, this.sceneDepthTexture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.DEPTH_COMPONENT24,
      nextW,
      nextH,
      0,
      gl.DEPTH_COMPONENT,
      gl.UNSIGNED_INT,
      null,
    );
    gl.bindTexture(gl.TEXTURE_2D, null);
  }

  updateViewProjMatrix(currViewProj: mat4) {
    mat4.copy(this.prevViewProjMatrix, this.currViewProjMatrix);
    mat4.copy(this.currViewProjMatrix, currViewProj);
  }

  renderSceneToFramebuffer(renderFn: () => void) {
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.sceneFramebuffer);
    renderFn();
  }

  getSceneFramebuffer(): WebGLFramebuffer {
    return this.sceneFramebuffer;
  }

  applyMotionBlur(depthTexture: WebGLTexture | null = this.sceneDepthTexture) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.disable(gl.DEPTH_TEST);
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    this.motionBlurShader.use();
    this.motionBlurShader.setInt("sceneTexture", 0);
    this.motionBlurShader.setInt("depthTexture", 1);
    this.motionBlurShader.setMat4("prevViewProj", this.prevViewProjMatrix);
    this.motionBlurShader.setMat4("currViewProj", this.currViewProjMatrix);

    const invViewProj = mat4.create();
    mat4.invert(invViewProj, this.currViewProjMatrix);
    this.motionBlurShader.setMat4("invViewProj", invViewProj);

    this.motionBlurShader.setInt("samples", this.blurSamples);
    this.motionBlurShader.setFloat("blurScale", this.blurScale);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.sceneColorTexture);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, depthTexture);

    gl.bindVertexArray(this.quadVAO);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.bindVertexArray(null);
  }

  dispose() {
    const gl = this.gl;
    gl.deleteFramebuffer(this.sceneFramebuffer);
    gl.deleteTexture(this.sceneColorTexture);
    gl.deleteTexture(this.sceneDepthTexture);
    gl.deleteVertexArray(this.quadVAO);
    gl.deleteBuffer(this.quadVBO);
    this.motionBlurShader.dispose();
  }
}

export const VSHADER_MOTION_BLUR: string = /* glsl */ `#version 300 es
  layout (location = 0) in vec2 aPos;
  layout (location = 1) in vec2 aTexCoords;

  out vec2 TexCoords;

  void main() {
    TexCoords = aTexCoords;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

export const FSHADER_MOTION_BLUR: string = /* glsl */ `#version 300 es
  precision highp float;

  out vec4 FragColor;
  in vec2 TexCoords;

  uniform sampler2D sceneTexture;
  uniform sampler2D depthTexture;
  uniform mat4 prevViewProj;
  uniform mat4 currViewProj;
  uniform mat4 invViewProj;
  uniform int samples;
  uniform float blurScale;

  void main() {
    float depth = texture(depthTexture, TexCoords).r;

    if (depth > 0.9999) {
      FragColor = texture(sceneTexture, TexCoords);
      return;
    }

    vec4 ndc = vec4(TexCoords * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    vec4 worldPos = invViewProj * ndc;
    worldPos /= worldPos.w;

    vec4 prevClip = prevViewProj * worldPos;
    prevClip /= prevClip.w;
    vec2 prevScreen = prevClip.xy * 0.5 + 0.5;

    vec2 velocity = (TexCoords - prevScreen) * blurScale;
    float velocityLen = length(velocity);
    float maxVelocity = 0.05;
    if (velocityLen > maxVelocity) {
      velocity = velocity * (maxVelocity / velocityLen);
    }

    if (velocityLen < 0.001) {
      FragColor = texture(sceneTexture, TexCoords);
      return;
    }

    vec4 color = vec4(0.0);
    float totalWeight = 0.0;
    int safeSamples = max(samples, 2);

    for (int i = 0; i < safeSamples; i++) {
      float t = (float(i) / float(safeSamples - 1)) - 0.5;
      vec2 sampleCoord = TexCoords + velocity * t;
      if (
        sampleCoord.x >= 0.0 && sampleCoord.x <= 1.0 &&
        sampleCoord.y >= 0.0 && sampleCoord.y <= 1.0
      ) {
        float weight = exp(-2.0 * t * t);
        color += texture(sceneTexture, sampleCoord) * weight;
        totalWeight += weight;
      }
    }

    FragColor = totalWeight > 0.0 ? color / totalWeight : texture(sceneTexture, TexCoords);
  }
`;

export const shader_motion_blur = {
  vs: VSHADER_MOTION_BLUR,
  fs: FSHADER_MOTION_BLUR,
};
