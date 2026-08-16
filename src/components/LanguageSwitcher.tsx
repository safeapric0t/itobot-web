import { Globe } from "lucide-react";
import { motion } from "motion/react";

import { useTranslations } from "@/i18n/I18nProvider";
import { type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
  onSelect?: () => void;
}

const languageOptions: { locale: Locale; label: string }[] = [
  { locale: "tr", label: "TR" },
  { locale: "en", label: "EN" },
];

export function LanguageSwitcher({
  className,
  onSelect,
}: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useTranslations();

  return (
    <div className={cn("group inline-flex items-center gap-2", className)}>
      <Globe className="h-4 w-4 text-muted-foreground transition-colors duration-300 group-hover:text-cyan-300" />

      <div
        role="group"
        aria-label={t("common.languageSwitcherLabel")}
        className="flex items-center gap-2"
      >
        {languageOptions.map((option, index) => {
          const isActive = option.locale === locale;
          const languageLabel =
            option.locale === "tr"
              ? t("common.languages.tr")
              : t("common.languages.en");

          return (
            <div key={option.locale} className="flex items-center gap-2">
              {index > 0 ? (
                <span className="text-[11px] text-muted-foreground/40">/</span>
              ) : null}

              <button
                type="button"
                aria-label={languageLabel}
                aria-pressed={isActive}
                onClick={() => {
                  if (!isActive) {
                    onSelect?.();
                    setLocale(option.locale);
                  }
                }}
                className={cn(
                  "relative min-w-[2ch] text-[11px] font-semibold tracking-[0.28em] transition-colors duration-300",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-cyan-300",
                )}
              >
                {option.label}
                {isActive ? (
                  <motion.span
                    layoutId="active-language-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-cyan-300 via-primary to-primary"
                  />
                ) : null}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
