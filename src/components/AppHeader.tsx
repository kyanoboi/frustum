import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useI18n } from "@/i18n";
import { useTheme } from "@/theme";

interface AppHeaderProps {
  rightSlot?: React.ReactNode;
}

const REPO_URL = "https://github.com/kyanoboi/glint";

export const AppHeader: React.FC<AppHeaderProps> = ({ rightSlot }) => {
  const { pathname } = useLocation();
  const { lang, toggleLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  const isLighting =
    pathname === "/" ||
    pathname.startsWith("/lighting") ||
    pathname.startsWith("/opengl");
  const isSpatial =
    pathname.startsWith("/spatial") || pathname.startsWith("/arcgis");
  const isDark = theme === "dark";

  return (
    <header className="app-header">
      <div className="app-header-left">
        <Link to="/lighting" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 64 64" fill="none">
              <polygon points="32,8 37.5,26.5 32,32" fill="currentColor" />
              <polygon points="32,8 26.5,26.5 32,32" fill="currentColor" fillOpacity="0.78" />
              <polygon points="56,32 37.5,26.5 32,32" fill="currentColor" fillOpacity="0.88" />
              <polygon points="56,32 37.5,37.5 32,32" fill="currentColor" fillOpacity="0.48" />
              <polygon points="32,56 37.5,37.5 32,32" fill="currentColor" fillOpacity="0.42" />
              <polygon points="32,56 26.5,37.5 32,32" fill="currentColor" fillOpacity="0.58" />
              <polygon points="8,32 26.5,37.5 32,32" fill="currentColor" fillOpacity="0.72" />
              <polygon points="8,32 26.5,26.5 32,32" fill="currentColor" />
              <circle cx="32" cy="32" r="2.8" fill="currentColor" />
            </svg>
          </span>
          <span>Glint</span>
        </Link>

        <span className="header-divider" aria-hidden="true" />

        <nav className="nav-tabs" aria-label={t("主导航", "Primary navigation")}>
          <Link to="/lighting" className={`nav-tab${isLighting ? " active" : ""}`}>
            {t("光影实验", "Lighting")}
          </Link>
          <Link to="/spatial" className={`nav-tab${isSpatial ? " active" : ""}`}>
            {t("三维地理", "Spatial 3D")}
          </Link>
        </nav>
      </div>

      <div className="app-header-right">
        {rightSlot}
        <button
          id="theme-toggle-btn"
          type="button"
          className="header-btn header-icon-btn"
          onClick={toggleTheme}
          title={
            isDark
              ? t("切换为亮色模式", "Switch to light mode")
              : t("切换为暗色模式", "Switch to dark mode")
          }
          aria-label={
            isDark
              ? t("切换为亮色模式", "Switch to light mode")
              : t("切换为暗色模式", "Switch to dark mode")
          }
        >
          {isDark ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>
        <button
          id="lang-toggle-btn"
          type="button"
          className="header-btn"
          onClick={toggleLang}
          title={t("切换为英文", "Switch to Chinese")}
        >
          {lang === "zh" ? "中 / EN" : "EN / 中"}
        </button>
        <a
          className="header-btn"
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>
    </header>
  );
};

export default AppHeader;
