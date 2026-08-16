import { defaultLocale, localeCookieKey, localeStorageKey, locales, type Locale } from "./config";
import type { TranslationKey, TranslationSchema, TranslationVariables } from "./schema";

const localeSet = new Set<string>(locales);
const URL_BASE = "https://itobot.local";

export function isLocale(value: string | undefined | null): value is Locale {
  return Boolean(value && localeSet.has(value));
}

export function getLocaleFromPath(pathname: string): Locale | null {
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  return isLocale(firstSegment) ? firstSegment : null;
}

export function stripLocaleFromPath(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return "/";
  }

  if (isLocale(segments[0])) {
    const remainingPath = segments.slice(1).join("/");
    return remainingPath ? `/${remainingPath}` : "/";
  }

  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

export function buildLocalizedPath(targetPath: string, locale: Locale): string {
  const { pathname, search, hash } = new URL(targetPath, URL_BASE);
  const pathWithoutLocale = stripLocaleFromPath(pathname);
  const normalizedPath = pathWithoutLocale === "/" ? "" : pathWithoutLocale;

  return `/${locale}${normalizedPath}${search}${hash}`;
}

export function readStoredLocale(): Locale | null {
  if (typeof window === "undefined") {
    return null;
  }

  const storedLocale = window.localStorage.getItem(localeStorageKey);
  return isLocale(storedLocale) ? storedLocale : null;
}

export function readLocaleFromCookie(): Locale | null {
  if (typeof document === "undefined") {
    return null;
  }

  const cookie = document.cookie
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${localeCookieKey}=`));

  if (!cookie) {
    return null;
  }

  const cookieValue = cookie.split("=")[1];
  return isLocale(cookieValue) ? cookieValue : null;
}

export function detectPreferredLocale(): Locale {
  if (typeof window === "undefined") {
    return defaultLocale;
  }

  const storedLocale = readStoredLocale();
  if (storedLocale) {
    return storedLocale;
  }

  const cookieLocale = readLocaleFromCookie();
  if (cookieLocale) {
    return cookieLocale;
  }

  const browserLocale = window.navigator.language.toLowerCase();
  return browserLocale.startsWith("tr") ? "tr" : defaultLocale;
}

export function persistLocale(locale: Locale): void {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(localeStorageKey, locale);
  }

  if (typeof document !== "undefined") {
    document.cookie = `${localeCookieKey}=${locale}; path=/; max-age=31536000; samesite=lax`;
  }
}

export function interpolate(template: string, variables?: TranslationVariables): string {
  if (!variables) {
    return template;
  }

  return template.replace(/\{\{(\w+)\}\}/g, (_, variableName: string) => {
    const value = variables[variableName];
    return value === undefined ? "" : String(value);
  });
}

export function getMessageValue(
  messages: TranslationSchema,
  key: TranslationKey,
): string {
  const value = key.split(".").reduce<unknown>((currentValue, segment) => {
    if (currentValue && typeof currentValue === "object" && segment in currentValue) {
      return (currentValue as Record<string, unknown>)[segment];
    }

    return undefined;
  }, messages);

  return typeof value === "string" ? value : key;
}
