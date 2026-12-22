import React, { useState } from "react";
import { useI18n } from "@/i18n";
import type { LessonItem } from "../config";
import { ShaderCodeViewer } from "./ShaderCodeViewer";

interface StudyDrawerProps {
  lesson: LessonItem;
  prevLesson?: LessonItem;
  nextLesson?: LessonItem;
  collapsed: boolean;
  onSelectLesson: (key: string) => void;
}

const DIFFICULTY_LABEL = {
  beginner: { zh: "入门", en: "Beginner" },
  intermediate: { zh: "进阶", en: "Intermediate" },
  advanced: { zh: "高级", en: "Advanced" },
} as const;

export const StudyDrawer: React.FC<StudyDrawerProps> = ({
  lesson,
  prevLesson,
  nextLesson,
  collapsed,
  onSelectLesson,
}) => {
  const { pick, t } = useI18n();
  const [tab, setTab] = useState<"guide" | "shader">("guide");

  return (
    <aside
      className={`study-drawer${collapsed ? " collapsed" : ""}`}
      aria-label={t("学习面板", "Study panel")}
    >
      <div className="drawer-tabs">
        <button
          id="tab-guide-btn"
          type="button"
          className={`drawer-tab${tab === "guide" ? " active" : ""}`}
          onClick={() => setTab("guide")}
        >
          {t("原理笔记", "Guide")}
        </button>
        <button
          id="tab-shader-btn"
          type="button"
          className={`drawer-tab${tab === "shader" ? " active" : ""}`}
          onClick={() => setTab("shader")}
        >
          {t("GLSL 着色器", "GLSL Shaders")} ({lesson.shaders.length})
        </button>
      </div>

      {tab === "guide" ? (
        <div className="drawer-content">
          <div className="lesson-header-block">
            <div className="lesson-tags-row">
              <span className="tag" style={{ fontFamily: "var(--font-mono)" }}>
                Ch 5.{lesson.code}
              </span>
              <span className={`tag diff-${lesson.difficulty}`}>
                {pick(DIFFICULTY_LABEL[lesson.difficulty])}
              </span>
              {lesson.requiresModel && (
                <span className="tag">{t("含示例 3D 模型", "Sample OBJ")}</span>
              )}
            </div>
            <h2 className="drawer-h2">{pick(lesson.title)}</h2>
            <p className="drawer-text">{pick(lesson.summary)}</p>
          </div>

          {lesson.requiresModel && (
            <div className="drawer-callout">
              {t(
                "提示：本课支持 Web Worker 零拷贝解析 OBJ。点击画布右上角「参数调节 → 加载内置背包模型」即可直接预览（也可上传本地 .obj）。",
                "Tip: This lesson parses OBJ meshes inside a Web Worker. Click 'Parameters → Load Sample Backpack' at top-right to preview instantly, or upload a custom .obj file.",
              )}
            </div>
          )}

          <section className="drawer-section">
            <h3 className="drawer-section-title">{t("核心要点", "Key Concepts")}</h3>
            <ul className="drawer-list">
              {lesson.keyPoints.map((pt, i) => (
                <li key={i}>{pick(pt)}</li>
              ))}
            </ul>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-section-title">{t("渲染管线", "Render Pipeline")}</h3>
            <ol className="drawer-list">
              {lesson.pipeline.map((step, i) => (
                <li key={i}>{pick(step)}</li>
              ))}
            </ol>
          </section>

          {lesson.formula && (
            <section className="drawer-section">
              <h3 className="drawer-section-title">{t("核心公式", "Core Equation")}</h3>
              <pre className="formula-box">{lesson.formula}</pre>
            </section>
          )}

          {lesson.diagram && (
            <section className="drawer-section">
              <h3 className="drawer-section-title">{t("辅助图解", "Reference Diagram")}</h3>
              <div className="diagram-frame">
                <img src={lesson.diagram.src} alt={pick(lesson.diagram.caption)} />
                <div className="diagram-caption">{pick(lesson.diagram.caption)}</div>
              </div>
            </section>
          )}

          {lesson.controlsHint && lesson.controlsHint.length > 0 && (
            <section className="drawer-section">
              <h3 className="drawer-section-title">{t("实验建议", "Try This")}</h3>
              <div className="control-hint-list">
                {lesson.controlsHint.map((hint, i) => (
                  <div key={i} className="control-hint-item">
                    {pick(hint)}
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="drawer-section">
            <h3 className="drawer-section-title">{t("源码与参考", "Source & Reference")}</h3>
            <div className="control-hint-item" style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
              {lesson.sourcePath}
            </div>
            <a
              href={lesson.referenceUrl}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: 12.5 }}
            >
              LearnOpenGL: {lesson.title.en} ↗
            </a>
          </section>

          <div className="drawer-nav-row">
            <button
              type="button"
              className="drawer-nav-btn"
              disabled={!prevLesson}
              onClick={() => prevLesson && onSelectLesson(prevLesson.key)}
            >
              <span className="drawer-nav-label">← {t("上一课", "Previous")}</span>
              <span className="drawer-nav-title">
                {prevLesson ? `${prevLesson.code} ${pick(prevLesson.title)}` : "—"}
              </span>
            </button>
            <button
              type="button"
              className="drawer-nav-btn right"
              disabled={!nextLesson}
              onClick={() => nextLesson && onSelectLesson(nextLesson.key)}
            >
              <span className="drawer-nav-label">{t("下一课", "Next")} →</span>
              <span className="drawer-nav-title">
                {nextLesson ? `${nextLesson.code} ${pick(nextLesson.title)}` : "—"}
              </span>
            </button>
          </div>
        </div>
      ) : (
        <ShaderCodeViewer key={lesson.key} passes={lesson.shaders} />
      )}
    </aside>
  );
};

export default StudyDrawer;
