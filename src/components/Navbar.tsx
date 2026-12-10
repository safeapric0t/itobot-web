import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Camera,
  ChevronDown,
  ClipboardList,
  Cpu,
  Heart,
  Mail,
  Menu,
  Trophy,
  Users,
} from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTranslations } from "@/i18n/I18nProvider";
import { appRoutes, navigationRoutes } from "@/i18n/routes";
import { cn } from "@/lib/utils";

import { LanguageSwitcher } from "./LanguageSwitcher";

type NavigationKey = (typeof navigationRoutes)[number]["key"];

const navIcons: Record<NavigationKey, typeof Cpu> = {
  home: Cpu,
  about: Users,
  gallery: Camera,
  projects: ClipboardList,
  sponsors: Heart,
  contact: Mail,
};

function getCompetitionPath(id: string) {
  switch (id) {
    case "frc":
      return appRoutes.frc;
    case "ftc":
      return appRoutes.ftc;
    case "tasarGelistir":
      return appRoutes.tasarGelistir;
    default:
      throw new Error(`Unsupported competition menu item: ${id}`);
  }
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCompetitionMenuOpen, setIsCompetitionMenuOpen] = useState(false);
  const [isMobileCompetitionMenuOpen, setIsMobileCompetitionMenuOpen] =
    useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { localizedPath, messages, t } = useTranslations();
  const competitionMenu = messages.competitionMenu;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsCompetitionMenuOpen(false);
    setIsMobileCompetitionMenuOpen(false);
  }, [location.pathname]);

  const localizedNavLinks = navigationRoutes.map((route) => ({
    ...route,
    href: localizedPath(route.path),
    label: t(route.labelKey),
    icon: navIcons[route.key],
  }));

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b bg-background/90 py-2 backdrop-blur-md"
          : "bg-transparent py-3 md:py-4"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link
          to={localizedPath(appRoutes.home)}
          className="group flex min-w-0 items-center gap-2 sm:gap-3"
        >
          <img
            src="/assets/images/itobot-logo.png"
            alt={t("navbar.brandLogoAlt")}
            className="h-10 w-auto shrink-0 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105 sm:h-12 md:h-14"
          />
          <span className="truncate font-heading text-base font-bold tracking-tight sm:text-lg md:text-xl">
            ITOBOT <span className="text-primary">6038</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {localizedNavLinks.map((link) => (
            <NavLink
              key={link.key}
              to={link.href}
              end={link.path === appRoutes.home}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium transition-colors duration-300 hover:text-cyan-300",
                  isActive ? "text-primary" : "text-foreground/80",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setIsCompetitionMenuOpen(true)}
            onMouseLeave={() => setIsCompetitionMenuOpen(false)}
          >
            <button
              type="button"
              aria-expanded={isCompetitionMenuOpen}
              aria-controls="desktop-competition-menu"
              onClick={() => setIsCompetitionMenuOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setIsCompetitionMenuOpen(false);
                }
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              <Trophy className="h-4 w-4 text-primary" />
              {competitionMenu.label}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  isCompetitionMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isCompetitionMenuOpen ? (
              <div
                id="desktop-competition-menu"
                className="absolute right-0 top-full z-[60] w-[min(70rem,calc(100vw-2rem))] rounded-2xl border border-primary/20 bg-background/98 p-5 shadow-2xl backdrop-blur-xl"
              >
                <div className="mb-4">
                  <h2 className="font-heading text-lg font-bold">
                    {competitionMenu.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {competitionMenu.description}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {competitionMenu.items.map((item) => (
                    <Link
                      key={item.id}
                      to={localizedPath(getCompetitionPath(item.id))}
                      onClick={() => setIsCompetitionMenuOpen(false)}
                      className="group overflow-hidden rounded-xl border border-primary/10 bg-card/60 transition-colors hover:border-primary/35 hover:bg-primary/5"
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="aspect-[16/8] w-full object-cover"
                      />
                      <div className="p-4">
                        <h3 className="mb-2 font-heading text-base font-bold group-hover:text-primary">
                          {item.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <LanguageSwitcher />

          <Button
            variant="outline"
            className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => navigate(localizedPath(appRoutes.join))}
          >
            {t("navbar.join")}
          </Button>
        </div>

        <div className="shrink-0 md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full border border-primary/20 bg-background/60 backdrop-blur-sm"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              }
            />

            <SheetContent
              side="right"
              className="w-[88vw] max-w-[360px] border-l border-primary/20 bg-background/95 px-6"
            >
              <div className="mb-6 mt-10 flex items-center justify-between gap-3 border-b border-primary/10 pb-6">
                <div className="flex items-center gap-3">
                  <img
                    src="/assets/images/itobot-logo.png"
                    alt={t("navbar.brandLogoAlt")}
                    className="h-12 w-auto object-contain"
                  />

                  <div>
                    <p className="font-heading text-lg font-bold tracking-tight">
                      ITOBOT <span className="text-primary">6038</span>
                    </p>
                    <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                      {t("navbar.mobileTagline")}
                    </p>
                  </div>
                </div>

                <LanguageSwitcher
                  onSelect={() => setIsMobileMenuOpen(false)}
                />
              </div>

              <div className="flex max-h-[calc(100vh-12rem)] flex-col gap-3 overflow-y-auto pb-2">
                {localizedNavLinks.map((link) => (
                  <NavLink
                    key={link.key}
                    to={link.href}
                    end={link.path === appRoutes.home}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-4 rounded-2xl border px-4 py-3 text-base font-medium transition-colors",
                        isActive
                          ? "border-primary/35 bg-primary/10 text-primary"
                          : "border-primary/10 bg-secondary/15 hover:border-primary/30 hover:text-primary",
                      )
                    }
                  >
                    <link.icon className="h-5 w-5 text-primary" />
                    {link.label}
                  </NavLink>
                ))}

                <div className="rounded-2xl border border-primary/10 bg-secondary/15 p-3">
                  <button
                    type="button"
                    aria-expanded={isMobileCompetitionMenuOpen}
                    aria-controls="mobile-competition-menu"
                    onClick={() =>
                      setIsMobileCompetitionMenuOpen((open) => !open)
                    }
                    className="flex w-full items-center gap-3 px-1 py-2 text-left text-base font-medium"
                  >
                    <Trophy className="h-5 w-5 text-primary" />
                    <span className="flex-1">{competitionMenu.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isMobileCompetitionMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isMobileCompetitionMenuOpen ? (
                    <div
                      id="mobile-competition-menu"
                      className="mt-2 flex flex-col gap-2 border-t border-primary/10 pt-3"
                    >
                      {competitionMenu.items.map((item) => (
                        <Link
                          key={item.id}
                          to={localizedPath(getCompetitionPath(item.id))}
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            setIsMobileCompetitionMenuOpen(false);
                          }}
                          className="flex items-center gap-3 rounded-xl border border-primary/10 bg-background/60 p-2 transition-colors hover:border-primary/30"
                        >
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="h-14 w-16 shrink-0 rounded-lg object-cover"
                          />
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold">
                              {item.title}
                            </span>
                            <span className="mt-1 block line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>

                <Button
                  className="mt-4 w-full bg-primary text-primary-foreground"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate(localizedPath(appRoutes.join));
                  }}
                >
                  {t("navbar.join")}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
