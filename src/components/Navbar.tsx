import { motion } from "motion/react";
import { Menu, Cpu, Users, Heart, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", href: "/", icon: Cpu },
  { name: "About Us", href: "/about", icon: Users },
  { name: "Our Team", href: "/team", icon: Users },
  { name: "Our Products", href: "/products", icon: Cpu },
  { name: "Robot", href: "/robot", icon: Cpu },
  { name: "Sponsors", href: "/sponsors", icon: Heart },
  { name: "Contact", href: "/contact", icon: Mail },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        <Link to="/" className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <img
            src="/assets/images/itobot-logo.png"
            alt="ITOBOT logo"
            className="h-10 w-auto shrink-0 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105 sm:h-12 md:h-14"
          />
          <span className="truncate font-heading text-base font-bold tracking-tight sm:text-lg md:text-xl">
            ITOBOT <span className="text-primary">6038</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Join Us
          </Button>
        </div>

        <div className="shrink-0 md:hidden">
          <Sheet>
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
              <div className="mb-8 mt-10 flex items-center gap-3 border-b border-primary/10 pb-6">
                <img
                  src="/assets/images/itobot-logo.png"
                  alt="ITOBOT logo"
                  className="h-12 w-auto object-contain"
                />
                <div>
                  <p className="font-heading text-lg font-bold tracking-tight">
                    ITOBOT <span className="text-primary">6038</span>
                  </p>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    FRC Team
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-secondary/15 px-4 py-3 text-base font-medium transition-colors hover:border-primary/30 hover:text-primary"
                  >
                    <link.icon className="h-5 w-5 text-primary" />
                    {link.name}
                  </Link>
                ))}
                <Button className="mt-4 w-full bg-primary text-primary-foreground">
                  Join Us
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
