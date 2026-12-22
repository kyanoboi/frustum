import { mat4, vec3, mat3 } from "gl-matrix";
import { initShaders } from "../index.ts";

export default class ShaderClass {
  gl: WebGL2RenderingContext | null;
  program: WebGLProgram | null;
  constructor(
    gl: WebGL2RenderingContext | null,
    shader: { vs: string; fs: string },
  ) {
    this.program = initShaders(gl, shader.vs, shader.fs) || null;
    this.gl = gl;
  }

  use() {
    if (!this.gl || !this.program) return;
    this.gl.useProgram(this.program);
  }

  setVec2(name: string, value: [number, number] | Float32Array) {
    if (!this.gl || !this.program) return;
    const position = this.gl.getUniformLocation(this.program, name);
    if (position) {
      this.gl.uniform2f(position, value[0], value[1]);
    }
  }

  setVec3(name: string, value: vec3 | Array<number>) {
    if (!this.gl || !this.program) return;
    const position = this.gl.getUniformLocation(this.program, name);
    if (!position) return;
    if (value instanceof Array || value instanceof Float32Array) {
      this.gl.uniform3fv(position, value);
    } else {
      this.gl.uniform3f(position, value[0], value[1], value[2]);
    }
  }

  setMat4(name: string, value: mat4) {
    if (!this.gl || !this.program) return;
    const position = this.gl.getUniformLocation(this.program, name);
    if (position) {
      this.gl.uniformMatrix4fv(position, false, value);
    }
  }

  setMat3(name: string, value: mat3) {
    if (!this.gl || !this.program) return;
    const position = this.gl.getUniformLocation(this.program, name);
    if (position) {
      this.gl.uniformMatrix3fv(position, false, value);
    }
  }

  setFloat(name: string, value: GLfloat) {
    if (!this.gl || !this.program) return;
    const position = this.gl.getUniformLocation(this.program, name);
    if (position) {
      this.gl.uniform1f(position, value);
    }
  }

  setInt(name: string, value: GLint) {
    if (!this.gl || !this.program) return;
    const position = this.gl.getUniformLocation(this.program, name);
    if (position) {
      this.gl.uniform1i(position, value);
    }
  }

  setFloatArray(name: string, value: Float32Array) {
    if (!this.gl || !this.program) return;
    const position = this.gl.getUniformLocation(this.program, name);
    if (position) {
      this.gl.uniform1fv(position, value);
    }
  }

  dispose() {
    if (this.gl && this.program) {
      this.gl.deleteProgram(this.program);
      this.program = null;
    }
  }
}
