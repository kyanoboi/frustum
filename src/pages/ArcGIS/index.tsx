import React, { useEffect, useRef, useState } from "react";
import View from "@arcgis/core/views/View";
import SceneView from "@arcgis/core/views/SceneView.js";
import Map from "@arcgis/core/Map.js";
import esriConfig from "@arcgis/core/config.js";
import "@arcgis/core/assets/esri/themes/light/main.css";
import Multipoint from "@arcgis/core/geometry/Multipoint.js";
import { AppHeader } from "@/components/AppHeader";
import { useI18n } from "@/i18n";

import TriangleRender from "./TriangleRenderNode";
import RadarScan from "./effects/RadarScan";

esriConfig.assetsPath = "./assets";

type EffectMode = "radar" | "triangle";

const ROADMAP_STUBS: Array<{ name: string; zh: string; en: string; path: string }> = [
  { name: "AlertPulse", zh: "告警脉冲圈", en: "Alert pulse ring", path: "effects/AlertPulse" },
  { name: "CityGlow", zh: "城市辉光", en: "City building glow", path: "effects/CityGlow" },
  { name: "DayNight", zh: "昼夜交替", en: "Day/night cycle", path: "effects/DayNight" },
  { name: "ElectricFence", zh: "电子围栏", en: "Electric fence wall", path: "effects/ElectricFence" },
  { name: "FloodSimulation", zh: "洪水淹没模拟", en: "Flood simulation", path: "effects/FloodSimulation" },
  { name: "FlyLine", zh: "3D 飞线", en: "3D animated fly lines", path: "effects/FlyLine" },
  { name: "GasDiffusion", zh: "气体扩散", en: "Gas diffusion plume", path: "effects/GasDiffusion" },
  { name: "Heatmap3D", zh: "3D 热力图", en: "3D heatmap surface", path: "effects/Heatmap3D" },
  { name: "PathTrail", zh: "动态轨迹", en: "Animated path trail", path: "effects/PathTrail" },
  { name: "TrafficFlow", zh: "交通流粒子", en: "Traffic flow lines", path: "effects/TrafficFlow" },
  { name: "UndergroundPipe", zh: "地下管网透视", en: "Underground pipes", path: "effects/UndergroundPipe" },
  { name: "WaterRipple", zh: "水面波纹", en: "Water ripple shader", path: "effects/WaterRipple" },
  { name: "WeatherParticles", zh: "雨雪天气粒子", en: "Weather particles", path: "effects/WeatherParticles" },
  { name: "Bloom", zh: "后处理泛光", en: "Post-process Bloom", path: "effects/postprocess/Bloom" },
  { name: "DOF", zh: "后处理景深", en: "Post-process DOF", path: "effects/postprocess/DOF" },
  { name: "GodRays", zh: "后处理丁达尔光", en: "Post-process God Rays", path: "effects/postprocess/GodRays" },
];

const MapComponent: React.FC = () => {
  const { t } = useI18n();
  const viewDivRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<SceneView | null>(null);
  const effectRef = useRef<{ destroy?: () => void } | null>(null);
  const samplePointsRef = useRef<number[][] | null>(null);

  const [mode, setMode] = useState<EffectMode>("radar");
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  useEffect(() => {
    document.title = t(
      "ArcGIS 3D 自定义 RenderNode — WebGL2 图形学实验台",
      "ArcGIS 3D RenderNode Lab — WebGL2 Lighting Lab",
    );
  }, [t]);

  useEffect(() => {
    if (!viewDivRef.current || viewRef.current) return;

    const map = new Map({
      basemap: "topo-3d",
      ground: "world-elevation",
    });

    const view: View & SceneView = new SceneView({
      viewingMode: "global",
      container: viewDivRef.current,
      map,
      zoom: 10,
      camera: {
        position: {
          x: 116.22792493013921,
          y: 39.926236653038366,
          z: 30000,
          spatialReference: { wkid: 4326 },
        },
        heading: 0,
        tilt: 0,
      },
    });

    view.attributionVisible = false;
    view.qualityProfile = "low";
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    view.qualitySettings.memoryLimit = 1024;

    viewRef.current = view;
    window.view = view;

    view.when(() => {
      const ground = view.map?.ground;
      const points = [
        [115.95209149044159, 39.92047245351777],
        [115.88452587627347, 39.8649244916831],
        [116.01805457777195, 39.86213639871335],
      ];
      ground
        ?.queryElevation(new Multipoint({ points }), { returnSampleInfo: true })
        .then((result) => {
          samplePointsRef.current = result.geometry.points;
          setStatusError(null);
          mountEffect(mode, view, result.geometry.points);
        })
        .catch((error) => {
          console.error("Failed to query elevation:", error);
          setStatusError(
            "Online ArcGIS elevation/basemap tiles could not be loaded in this environment.",
          );
        });
    });

    return () => {
      effectRef.current?.destroy?.();
      effectRef.current = null;
      viewRef.current?.destroy();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const mountEffect = (
    nextMode: EffectMode,
    view: SceneView,
    trianglePoints: number[][],
  ) => {
    effectRef.current?.destroy?.();
    effectRef.current = null;

    if (nextMode === "radar") {
      const centerLon =
        (trianglePoints[0][0] + trianglePoints[1][0] + trianglePoints[2][0]) / 3;
      const centerLat =
        (trianglePoints[0][1] + trianglePoints[1][1] + trianglePoints[2][1]) / 3;
      const centerElev =
        (trianglePoints[0][2] + trianglePoints[1][2] + trianglePoints[2][2]) / 3;
      effectRef.current = new RadarScan({
        view,
        center: [centerLon, centerLat, centerElev],
        radius: 5000,
        color: [0.0, 1.0, 1.0],
      });
    } else {
      effectRef.current = new TriangleRender({
        view,
        points: trianglePoints,
      });
    }
  };

  useEffect(() => {
    const view = viewRef.current;
    const pts = samplePointsRef.current;
    if (!view || !pts) return;
    mountEffect(mode, view, pts);
  }, [mode]);

  return (
    <div className="app-shell">
      <AppHeader />
      <div className="lab-body">
        <div ref={viewDivRef} style={{ flex: 1, width: "100%", height: "100%" }} />

        <aside className="arcgis-panel">
          <div>
            <h1 className="arcgis-title">
              {t("ArcGIS 3D 自定义 RenderNode", "ArcGIS 3D Custom RenderNode")}
            </h1>
            <p className="arcgis-desc" style={{ marginTop: 4 }}>
              {t(
                "在 @arcgis/core 5.x SceneView 渲染管线中注入自定义 WebGL2 着色器效果。",
                "Inject custom WebGL2 shaders directly into the @arcgis/core 5.x SceneView render pipeline.",
              )}
            </p>
          </div>

          {statusError && (
            <div className="arcgis-status">
              {t(
                "当前网络环境无法加载在线 ArcGIS 底图/高程瓦片，请在可访问外网的浏览器中查看三维效果。",
                statusError,
              )}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="drawer-section-title">
              {t("已实现示例 (2)", "Implemented Demos (2)")}
            </span>
            <button
              type="button"
              className={`arcgis-mode-btn${mode === "radar" ? " active" : ""}`}
              onClick={() => setMode("radar")}
            >
              <strong style={{ fontSize: 12.5 }}>
                {t("RadarScan · 屏幕空间雷达扫描", "RadarScan · Screen-Space Depth")}
              </strong>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                src/pages/ArcGIS/effects/RadarScan
              </span>
            </button>

            <button
              type="button"
              className={`arcgis-mode-btn${mode === "triangle" ? " active" : ""}`}
              onClick={() => setMode("triangle")}
            >
              <strong style={{ fontSize: 12.5 }}>
                {t("TriangleRenderNode · 基础三角形", "TriangleRenderNode · Basics")}
              </strong>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                src/pages/ArcGIS/TriangleRenderNode
              </span>
            </button>
          </div>

          <div>
            <button
              type="button"
              className="header-btn"
              style={{ width: "100%", justifyContent: "space-between" }}
              onClick={() => setShowRoadmap((v) => !v)}
            >
              <span>{t("待实现规划 (16 个占位模块)", "Roadmap Stubs (16 planned)")}</span>
              <span>{showRoadmap ? "−" : "+"}</span>
            </button>

            {showRoadmap && (
              <div className="arcgis-roadmap-list">
                {ROADMAP_STUBS.map((stub) => (
                  <div key={stub.name} className="arcgis-roadmap-item">
                    <span>
                      <strong>{stub.name}</strong> · {t(stub.zh, stub.en)}
                    </span>
                    <span className="arcgis-roadmap-badge">TODO</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default MapComponent;
