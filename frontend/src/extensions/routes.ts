import type { RouteRecordRaw } from 'vue-router';

type RouteModuleMap = Record<string, { default?: RouteRecordRaw }>;

// nPanel has no proprietary extension route tree.
export function getExtensionRoutes(_baseModules: RouteModuleMap = {}): RouteModuleMap {
    return {};
}

export const getXpackRoutes = getExtensionRoutes;
