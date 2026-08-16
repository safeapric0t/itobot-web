import en from "@/locales/en.json";
import tr from "@/locales/tr.json";

import type { Locale } from "./config";
import type { TranslationSchema } from "./schema";

export const resources = {
  en,
  tr,
} satisfies Record<Locale, TranslationSchema>;

export type Messages = TranslationSchema;
