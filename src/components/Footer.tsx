import { Instagram, Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-background pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="mb-16 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-6 flex items-center justify-center gap-3 md:justify-start">
              <img
                src="/assets/images/itobot-logo.png"
                alt="ITOBOT logo"
                className="h-10 w-auto object-contain sm:h-12"
              />
              <span className="font-heading text-2xl font-bold tracking-tighter">
                ITOBOT
              </span>
            </div>
            <p className="mx-auto mb-8 max-w-sm text-center leading-relaxed text-muted-foreground md:mx-0 md:text-left">
              Inspiring the next generation of STEM leaders through the
              excitement of robotics and the values of FIRST.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:justify-start">
              {[Instagram, Twitter, Linkedin, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 transition-all hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-center font-heading text-lg font-bold uppercase tracking-widest md:text-left">
              Quick Links
            </h4>
            <ul className="space-y-4 text-center text-muted-foreground md:text-left">
              <li>
                <Link to="/about" className="transition-colors hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/team" className="transition-colors hover:text-primary">
                  Our Team
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="transition-colors hover:text-primary"
                >
                  Our Products
                </Link>
              </li>
              <li>
                <Link
                  to="/sponsors"
                  className="transition-colors hover:text-primary"
                >
                  Sponsors
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-center font-heading text-lg font-bold uppercase tracking-widest md:text-left">
              Contact
            </h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start justify-center gap-3 text-center md:justify-start md:text-left">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <span>Istanbul, Turkey</span>
              </li>
              <li className="flex items-center justify-center gap-3 md:justify-start">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <span>+90 (212) 555 0101</span>
              </li>
              <li className="flex items-center justify-center gap-3 md:justify-start">
                <Mail className="h-5 w-5 shrink-0 text-primary" />
                <span>contact@team6038.com</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="mb-8 bg-primary/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-muted-foreground md:flex-row md:text-left">
          <p>© 2026 FRC Team 6038 ITOBOT. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-5 sm:gap-8 md:justify-end">
            <a href="#" className="transition-colors hover:text-primary">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-primary">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
