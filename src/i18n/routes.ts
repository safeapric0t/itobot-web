import type { TranslationKey } from "./schema";

export const appRoutes = {
  home: "/",
  about: "/about",
  tasarGelistir: "/tasarla-gelistir",
  gallery: "/gallery",
  projects: "/projects",
  sponsors: "/sponsors",
  contact: "/contact",
  join: "/join-us",
  adminProjects: "/admin/projects",
} as const;

export type AppRouteKey = keyof typeof appRoutes;

export interface NavigationRoute {
  key: AppRouteKey;
  path: (typeof appRoutes)[AppRouteKey];
  labelKey: TranslationKey;
}

export const navigationRoutes: NavigationRoute[] = [
  { key: "home", path: appRoutes.home, labelKey: "navbar.links.home" },
  { key: "about", path: appRoutes.about, labelKey: "navbar.links.about" },
  { key: "tasarGelistir", path: appRoutes.tasarGelistir, labelKey: "navbar.links.tasarGelistir" },
  { key: "gallery", path: appRoutes.gallery, labelKey: "navbar.links.gallery" },
  { key: "projects", path: appRoutes.projects, labelKey: "navbar.links.projects" },
  { key: "sponsors", path: appRoutes.sponsors, labelKey: "navbar.links.sponsors" },
  { key: "contact", path: appRoutes.contact, labelKey: "navbar.links.contact" },
];
