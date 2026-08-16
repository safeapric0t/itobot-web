import { useRef } from "react";
import { Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import { Separator } from "@/components/ui/separator";
import { useTranslations } from "@/i18n/I18nProvider";
import { navigationRoutes } from "@/i18n/routes";
import { useProjects } from "@/lib/projects";

const mapsUrl = "https://maps.app.goo.gl/243Z32KNudAgtvux6";
const instagramUrl = "https://www.instagram.com/itobot6038/";
const linkedinUrl = "https://www.linkedin.com/company/itobot";
const primaryEmail = "info@team6038.com";
const secondaryEmail = "itobot6038@gmail.com";

export function Footer() {
  const { localizedPath, messages, t } = useTranslations();
  const { openLogin } = useProjects();
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<number | null>(null);
  const quickLinks = navigationRoutes.filter((route) =>
    ["about", "gallery", "projects", "products", "sponsors"].includes(route.key),
  );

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
    <footer className="border-t border-primary/10 bg-background pb-10 pt-20">
      <div className="container mx-auto px-4">
        <div className="mb-16 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-6 flex items-center justify-center gap-3 md:justify-start">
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
                ITOBOT
              </Link>
            </div>

            <p className="mx-auto mb-8 max-w-sm text-center leading-relaxed text-muted-foreground md:mx-0 md:text-left">
              {messages.footer.description}
            </p>

            <div className="flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${primaryEmail}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-center font-heading text-lg font-bold uppercase tracking-widest md:text-left">
              {messages.footer.quickLinksTitle}
            </h4>
            <ul className="space-y-4 text-center text-muted-foreground md:text-left">
              {quickLinks.map((route) => (
                <li key={route.key}>
                  <Link
                    to={localizedPath(route.path)}
                    className="transition-colors hover:text-primary"
                  >
                    {t(route.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-center font-heading text-lg font-bold uppercase tracking-widest md:text-left">
              {messages.footer.contactTitle}
            </h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start justify-center gap-3 text-center md:justify-start md:text-left">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  {messages.footer.location}
                </a>
              </li>
              <li className="flex items-center justify-center gap-3 md:justify-start">
                <Mail className="h-5 w-5 shrink-0 text-primary" />
                <div className="flex flex-wrap justify-center gap-x-2 md:justify-start">
                  <a
                    href={`mailto:${primaryEmail}`}
                    className="transition-colors hover:text-primary"
                  >
                    {primaryEmail}
                  </a>
                  <span>&bull;</span>
                  <a
                    href={`mailto:${secondaryEmail}`}
                    className="transition-colors hover:text-primary"
                  >
                    {secondaryEmail}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="mb-8 bg-primary/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-muted-foreground md:flex-row md:text-left">
          <p>{messages.footer.copyright}</p>
          <div className="flex flex-wrap justify-center gap-5 sm:gap-8 md:justify-end">
            <a href="#" className="transition-colors hover:text-primary">
              {messages.footer.privacy}
            </a>
            <a href="#" className="transition-colors hover:text-primary">
              {messages.footer.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
