import { createContext, useContext, useEffect, type ReactNode } from "react";

import { buildLocalizedPath, getMessageValue, interpolate, persistLocale } from "./utils";
import type { Locale } from "./config";
import type { Messages } from "./resources";
import { resources } from "./resources";
import type { TranslationKey, TranslationVariables } from "./schema";
import { useProjects } from "@/lib/projects";

interface I18nContextValue {
  locale: Locale;
  messages: Messages;
  t: (key: TranslationKey, variables?: TranslationVariables) => string;
  setLocale: (locale: Locale) => void;
  localizedPath: (path: string, targetLocale?: Locale) => string;
}

interface I18nProviderProps {
  children: ReactNode;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  children,
  locale,
  onLocaleChange,
}: I18nProviderProps) {
  const { siteContent } = useProjects();
  const messages = { ...resources[locale], ...siteContent[locale] };

  useEffect(() => {
    document.documentElement.lang = locale;
    persistLocale(locale);
  }, [locale]);

  return (
    <I18nContext.Provider
      value={{
        locale,
        messages,
        t: (key, variables) =>
          interpolate(getMessageValue(messages, key), variables),
        setLocale: onLocaleChange,
        localizedPath: (path, targetLocale = locale) =>
          buildLocalizedPath(path, targetLocale),
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslations(): I18nContextValue {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useTranslations must be used within an I18nProvider.");
  }

  return context;
}
