import type { TranslationKey } from "./schema";

export const appRoutes = {
  home: "/",
  about: "/about",
  gallery: "/gallery",
  projects: "/projects",
  products: "/products",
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
  { key: "gallery", path: appRoutes.gallery, labelKey: "navbar.links.gallery" },
  { key: "projects", path: appRoutes.projects, labelKey: "navbar.links.projects" },
  { key: "products", path: appRoutes.products, labelKey: "navbar.links.products" },
  { key: "sponsors", path: appRoutes.sponsors, labelKey: "navbar.links.sponsors" },
  { key: "contact", path: appRoutes.contact, labelKey: "navbar.links.contact" },
];
