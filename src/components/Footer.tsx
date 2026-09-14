import { useRef } from "react";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

import { Separator } from "@/components/ui/separator";
import { useTranslations } from "@/i18n/I18nProvider";
import { useProjects } from "@/lib/projects";

const instagramUrl = "https://www.instagram.com/itobot6038/";
const linkedinUrl = "https://www.linkedin.com/company/itobot";
const primaryEmail = "info@team6038.com";

export function Footer() {
  const { localizedPath, messages } = useTranslations();
  const { openLogin } = useProjects();
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<number | null>(null);

  const handleLogoClick = () => {
    clickCountRef.current += 1;

    if (clickTimerRef.current) {
      window.clearTimeout(clickTimerRef.current);
    }

    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      openLogin();
      return;
    }

    clickTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
    }, 700);
  };

  return (
    <footer className="border-t border-primary/10 bg-background pb-10 pt-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={handleLogoClick}
              className="rounded-full outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={messages.footer.brandLogoAlt}
            >
              <img
                src="/assets/images/itobot-logo.png"
                alt={messages.footer.brandLogoAlt}
                className="h-10 w-auto object-contain sm:h-12"
              />
            </button>

            <Link to={localizedPath("/")} className="font-heading text-2xl font-bold tracking-tighter">
              ITOBOT <span className="text-primary">6038</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-end">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${primaryEmail}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <Separator className="mb-8 bg-primary/10" />

        <p className="text-center text-sm text-muted-foreground">{messages.footer.copyright}</p>
      </div>
    </footer>
  );
}
