import { ComponentType, lazy, createElement } from "react";
import { RouteObject, Navigate, useLocation } from "react-router-dom";

// 使用交叉类型扩展 RouteObject
export type IRoute = RouteObject & {
  /**
   * 是否是菜单项
   * @default true
   */
  isMenu?: boolean;
  /**
   * 生成菜单的姓名
   */
  name: string;
  component: ComponentType;
  /**
   * 是否触发守卫逻辑
   * @default true
   */
  needGuard?: boolean;
  children?: IRoute[];
};

interface IRouteConfig {
  routes: IRoute[];
}

function makeRedirect(to: string): ComponentType {
  return function RedirectPreserveSearch() {
    const { search } = useLocation();
    return createElement(Navigate, { to: `${to}${search}`, replace: true });
  };
}

const routeConfig: IRouteConfig = {
  routes: [
    {
      name: "root",
      path: "/",
      component: makeRedirect("/lighting"),
      isMenu: false,
    },
    {
      name: "lighting",
      path: "/lighting",
      component: lazy(() => import("@/pages/OpenGL")),
    },
    {
      name: "spatial",
      path: "/spatial",
      component: lazy(() => import("@/pages/ArcGIS")),
    },
    // Backwards-compatible redirects for previously shared links
    {
      name: "legacy-opengl",
      path: "/opengl",
      component: makeRedirect("/lighting"),
      isMenu: false,
    },
    {
      name: "legacy-arcgis",
      path: "/arcgis",
      component: makeRedirect("/spatial"),
      isMenu: false,
    },
  ],
};

export default routeConfig;
