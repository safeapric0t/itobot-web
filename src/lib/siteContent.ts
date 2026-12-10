import type { Locale } from "@/i18n/config";
import { resources } from "@/i18n/resources";
import type { TranslationSchema } from "@/i18n/schema";

export const managedContentSections = [
  "about",
  "tasarGelistir",
  "gallery",
  "competitionMenu",
] as const;

export type ManagedContentSection = (typeof managedContentSections)[number];
type ManagedContent = Pick<TranslationSchema, ManagedContentSection>;
export type ManagedContentValue = ManagedContent[ManagedContentSection];
export type SiteContent = Record<Locale, Partial<ManagedContent>>;

export const emptySiteContent: SiteContent = {
  en: {},
  tr: {},
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function matchesTemplate(value: unknown, template: unknown): boolean {
  if (Array.isArray(template)) {
    return (
      Array.isArray(value) &&
      (template.length === 0 ||
        value.every((item) => matchesTemplate(item, template[0])))
    );
  }

  if (isRecord(template)) {
    return (
      isRecord(value) &&
      Object.entries(template).every(
        ([key, child]) => key in value && matchesTemplate(value[key], child),
      )
    );
  }

  return typeof value === typeof template;
}

export function isManagedContentValue(
  locale: Locale,
  section: ManagedContentSection,
  value: unknown,
): value is ManagedContentValue {
  return matchesTemplate(value, resources[locale][section]);
}

export function parseSiteContent(value: unknown): SiteContent {
  if (!isRecord(value)) {
    throw new Error("Site content must be an object.");
  }

  if (
    Object.keys(value).some(
      (key) => key !== "en" && key !== "tr",
    )
  ) {
    throw new Error("Site content contains an unsupported language.");
  }

  for (const locale of ["en", "tr"] as const) {
    const localizedContent = value[locale];

    if (localizedContent === undefined) {
      continue;
    }

    if (!isRecord(localizedContent)) {
      throw new Error(`Content for ${locale} must be an object.`);
    }

    if (
      Object.keys(localizedContent).some(
        (key) => !managedContentSections.some((section) => section === key),
      )
    ) {
      throw new Error(`Content for ${locale} contains an unsupported section.`);
    }

    for (const section of managedContentSections) {
      const sectionContent = localizedContent[section];

      if (sectionContent === undefined) {
        continue;
      }

      if (!isManagedContentValue(locale, section, sectionContent)) {
        throw new Error(`Invalid ${section} content for ${locale}.`);
      }
    }
  }

  return value as SiteContent;
}
