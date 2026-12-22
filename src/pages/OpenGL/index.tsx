import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AppHeader } from "@/components/AppHeader";
import { useI18n } from "@/i18n";
import {
  DEFAULT_LESSON_KEY,
  LESSON_GROUPS,
  LESSON_MAP,
  LESSONS,
} from "./config";
import { StudyDrawer } from "./components/StudyDrawer";
import type { DemoScene } from "./utils/types";

const OpenGLLab: React.FC = () => {
  const { lang, pick, t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramKey = searchParams.get("demo") || DEFAULT_LESSON_KEY;
  const selectedKey = LESSON_MAP[paramKey] ? paramKey : DEFAULT_LESSON_KEY;

  const [query, setQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 780,
  );
  const [drawerCollapsed, setDrawerCollapsed] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 1120,
  );
  const [fps, setFps] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const guiHostRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<DemoScene | null>(null);

  const currentIndex = useMemo(
    () => LESSONS.findIndex((item) => item.key === selectedKey),
    [selectedKey],
  );
  const currentLesson = LESSONS[currentIndex >= 0 ? currentIndex : 0];
  const prevLesson = currentIndex > 0 ? LESSONS[currentIndex - 1] : undefined;
  const nextLesson =
    currentIndex >= 0 && currentIndex < LESSONS.length - 1
      ? LESSONS[currentIndex + 1]
      : undefined;

  const selectLesson = (key: string) => {
    setSearchParams({ demo: key }, { replace: true });
    if (window.innerWidth < 780) {
      setSidebarCollapsed(true);
    }
  };

  // Filtered groups for sidebar search
  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LESSON_GROUPS;
    return LESSON_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.code.toLowerCase().includes(q) ||
          item.title.zh.toLowerCase().includes(q) ||
          item.title.en.toLowerCase().includes(q) ||
          item.subtitle.zh.toLowerCase().includes(q) ||
          item.subtitle.en.toLowerCase().includes(q) ||
          item.key.toLowerCase().includes(q),
      ),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  // Mount & cleanly dispose WebGL2 demo scene + attach ResizeObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    const guiHost = guiHostRef.current;
    if (!canvas) return;

    if (guiHost) guiHost.innerHTML = "";
    const instance = new currentLesson.Demo(canvas, {
      guiContainer: guiHost ?? undefined,
      lang,
    });
    instanceRef.current = instance;

    const ro = new ResizeObserver(() => {
      instanceRef.current?.resize?.();
    });
    ro.observe(canvas);

    return () => {
      ro.disconnect();
      instance.destroy();
      if (guiHost) guiHost.innerHTML = "";
      instanceRef.current = null;
    };
  }, [currentLesson, lang]);

  // Lightweight FPS sampler
  useEffect(() => {
    let rafId = 0;
    let frames = 0;
    let last = performance.now();
    const tick = (now: number) => {
      frames += 1;
      if (now - last >= 600) {
        setFps(Math.round((frames * 1000) / (now - last)));
        frames = 0;
        last = now;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [currentLesson]);

  // Keep page title synced with selected lesson
  useEffect(() => {
    document.title = `${currentLesson.code} ${pick(currentLesson.title)} — WebGL2 Lighting Lab`;
  }, [currentLesson, pick]);

  const handleResetCamera = () => {
    instanceRef.current?.resetCamera?.();
  };

  return (
    <div className="app-shell">
      <AppHeader
        rightSlot={
          <>
            <button
              id="toggle-sidebar-btn"
              type="button"
              className={`header-btn${!sidebarCollapsed ? " active" : ""}`}
              onClick={() => setSidebarCollapsed((v) => !v)}
            >
              {t("目录", "Lessons")}
            </button>
            <button
              id="toggle-drawer-btn"
              type="button"
              className={`header-btn${!drawerCollapsed ? " active" : ""}`}
              onClick={() => setDrawerCollapsed((v) => !v)}
            >
              {t("笔记 / Shader", "Notes / Shader")}
            </button>
          </>
        }
      />

      <div className="lab-body">
        <aside
          className={`lesson-sidebar${sidebarCollapsed ? " collapsed" : ""}`}
          aria-label={t("课程目录", "Lesson catalog")}
        >
          <div className="sidebar-search-wrap">
            <input
              id="lesson-search-input"
              type="search"
              className="sidebar-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("搜索章节或关键词…", "Filter lessons or topics…")}
            />
          </div>

          <div className="lesson-list">
            {filteredGroups.map((group) => (
              <div key={group.groupId}>
                <div className="lesson-group-label">{pick(group.label)}</div>
                {group.items.map((item) => (
                  <button
                    key={item.key}
                    id={`lesson-item-${item.key}`}
                    type="button"
                    className={`lesson-item${item.key === selectedKey ? " active" : ""}`}
                    onClick={() => selectLesson(item.key)}
                  >
                    <span className="lesson-index">{item.code}</span>
                    <span className="lesson-meta">
                      <span className="lesson-title">{pick(item.title)}</span>
                      <span className="lesson-sub">{pick(item.subtitle)}</span>
                    </span>
                  </button>
                ))}
              </div>
            ))}
            {filteredGroups.length === 0 && (
              <div style={{ padding: "24px 12px", fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
                {t("未找到匹配的课程", "No matching lessons")}
              </div>
            )}
          </div>

          <div className="sidebar-footer">
            <span>LearnOpenGL Ch.5</span>
            <span style={{ fontFamily: "var(--font-mono)" }}>
              {currentIndex + 1} / {LESSONS.length}
            </span>
          </div>
        </aside>

        <main className="lab-viewport">
          <div className="viewport-top-left">
            <button
              type="button"
              className="icon-btn"
              disabled={!prevLesson}
              onClick={() => prevLesson && selectLesson(prevLesson.key)}
              title={t("上一课", "Previous lesson")}
              aria-label={t("上一课", "Previous lesson")}
            >
              ‹
            </button>
            <div className="viewport-chip">
              <span className="mono-badge">5.{currentLesson.code}</span>
              <span className="chip-title">{pick(currentLesson.title)}</span>
            </div>
            <button
              type="button"
              className="icon-btn"
              disabled={!nextLesson}
              onClick={() => nextLesson && selectLesson(nextLesson.key)}
              title={t("下一课", "Next lesson")}
              aria-label={t("下一课", "Next lesson")}
            >
              ›
            </button>
          </div>

          <div ref={guiHostRef} className="gui-host" />

          <canvas key={currentLesson.key} ref={canvasRef} className="lab-canvas" />

          <div className="viewport-hud">
            <div className="hud-pill hud-controls-group">
              <span className="hud-kbd">
                <kbd>{t("左键拖拽", "Drag")}</kbd> {t("旋转", "Orbit")}
              </span>
              <span className="hud-kbd">
                <kbd>WASD</kbd> {t("移动", "Move")}
              </span>
              <span className="hud-kbd">
                <kbd>{t("滚轮", "Scroll")}</kbd> {t("缩放", "Zoom")}
              </span>
              <span className="hud-kbd">
                <kbd>R</kbd> {t("重置", "Reset")}
              </span>
              <button
                type="button"
                className="hud-reset-btn"
                onClick={handleResetCamera}
              >
                {t("重置视角", "Reset View")}
              </button>
            </div>

            {fps !== null && (
              <div className="hud-pill">
                <span className="hud-fps">{fps} FPS</span>
              </div>
            )}
          </div>
        </main>

        <StudyDrawer
          lesson={currentLesson}
          prevLesson={prevLesson}
          nextLesson={nextLesson}
          collapsed={drawerCollapsed}
          onSelectLesson={selectLesson}
        />
      </div>
    </div>
  );
};

export default OpenGLLab;
