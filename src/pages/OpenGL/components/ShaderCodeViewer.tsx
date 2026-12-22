import React, { useMemo, useState } from "react";
import { useI18n } from "@/i18n";

export interface ShaderPassSource {
  id: string;
  label: string;
  vs: string;
  fs: string;
}

interface ShaderCodeViewerProps {
  passes: ShaderPassSource[];
}

const GLSL_KEYWORDS = new Set([
  "void",
  "if",
  "else",
  "for",
  "while",
  "do",
  "return",
  "break",
  "continue",
  "discard",
  "struct",
  "const",
  "in",
  "out",
  "inout",
  "uniform",
  "layout",
  "location",
  "precision",
  "highp",
  "mediump",
  "lowp",
  "true",
  "false",
]);

const GLSL_TYPES = new Set([
  "float",
  "int",
  "uint",
  "bool",
  "vec2",
  "vec3",
  "vec4",
  "ivec2",
  "ivec3",
  "ivec4",
  "mat2",
  "mat3",
  "mat4",
  "sampler2D",
  "samplerCube",
]);

const GLSL_BUILTINS = new Set([
  "texture",
  "textureSize",
  "normalize",
  "dot",
  "cross",
  "pow",
  "max",
  "min",
  "clamp",
  "mix",
  "smoothstep",
  "reflect",
  "length",
  "abs",
  "exp",
  "floor",
  "fract",
  "sin",
  "cos",
  "tan",
  "inverse",
  "transpose",
  "gl_Position",
  "gl_FragCoord",
  "gl_FragDepth",
]);

function renderHighlightedLine(line: string): React.ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("//")) {
    return <span className="tok-comment">{line}</span>;
  }
  if (trimmed.startsWith("#")) {
    return <span className="tok-directive">{line}</span>;
  }

  // Split inline trailing comment first
  const commentIdx = line.indexOf("//");
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

  const tokens = codePart.split(/(\b\d+(?:\.\d+)?f?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (/^\d+(?:\.\d+)?f?$/.test(tok)) {
          return (
            <span key={i} className="tok-number">
              {tok}
            </span>
          );
        }
        if (GLSL_KEYWORDS.has(tok)) {
          return (
            <span key={i} className="tok-keyword">
              {tok}
            </span>
          );
        }
        if (GLSL_TYPES.has(tok)) {
          return (
            <span key={i} className="tok-type">
              {tok}
            </span>
          );
        }
        if (GLSL_BUILTINS.has(tok)) {
          return (
            <span key={i} className="tok-builtin">
              {tok}
            </span>
          );
        }
        return <React.Fragment key={i}>{tok}</React.Fragment>;
      })}
      {commentPart && <span className="tok-comment">{commentPart}</span>}
    </>
  );
}

export const ShaderCodeViewer: React.FC<ShaderCodeViewerProps> = ({ passes }) => {
  const { t } = useI18n();
  const [passIdx, setPassIdx] = useState(0);
  const [stage, setStage] = useState<"fs" | "vs">("fs");
  const [copied, setCopied] = useState(false);

  const safeIdx = passIdx < passes.length ? passIdx : 0;
  const currentPass = passes[safeIdx];
  const source = (stage === "fs" ? currentPass?.fs : currentPass?.vs) ?? "";
  const lines = useMemo(() => source.trim().split("\n"), [source]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(source.trim());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  if (!currentPass) return null;

  return (
    <div className="shader-viewer">
      <div className="shader-toolbar">
        {passes.length > 1 ? (
          <select
            className="shader-select"
            value={safeIdx}
            onChange={(e) => setPassIdx(Number(e.target.value))}
            aria-label={t("选择着色器 Pass", "Select shader pass")}
          >
            {passes.map((pass, idx) => (
              <option key={pass.id} value={idx}>
                {pass.label}
              </option>
            ))}
          </select>
        ) : (
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--text-secondary)" }}>
            {currentPass.label}
          </span>
        )}

        <div className="shader-stage-toggle">
          <button
            type="button"
            className={`shader-stage-btn${stage === "vs" ? " active" : ""}`}
            onClick={() => setStage("vs")}
          >
            VS
          </button>
          <button
            type="button"
            className={`shader-stage-btn${stage === "fs" ? " active" : ""}`}
            onClick={() => setStage("fs")}
          >
            FS
          </button>
        </div>

        <button type="button" className="header-btn" onClick={handleCopy}>
          {copied ? t("已复制", "Copied") : t("复制", "Copy")}
        </button>
      </div>

      <div className="shader-code-scroll">
        {lines.map((line, i) => (
          <div key={i} className="shader-line">
            <span className="shader-ln">{i + 1}</span>
            <span>{renderHighlightedLine(line)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShaderCodeViewer;
