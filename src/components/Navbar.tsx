import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Camera, ClipboardList, Cpu, Heart, Mail, Menu, Rocket, Users } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTranslations } from "@/i18n/I18nProvider";
import { appRoutes, navigationRoutes, type AppRouteKey } from "@/i18n/routes";
import { cn } from "@/lib/utils";

import { LanguageSwitcher } from "./LanguageSwitcher";

const navIcons: Record<AppRouteKey, typeof Cpu> = {
  home: Cpu,
  about: Users,
  tasarGelistir: Rocket,
  gallery: Camera,
  projects: ClipboardList,
  sponsors: Heart,
  contact: Mail,
  join: Users,
  adminProjects: Cpu,
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { localizedPath, t } = useTranslations();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full border border-primary/20 bg-background/60 backdrop-blur-sm"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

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

              <div className="flex flex-col gap-3">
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
