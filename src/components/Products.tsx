import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, Chrome, Globe, LineChart, Users } from "lucide-react";

const products = [
  {
    title: "Scouting Platform",
    subtitle: "scouting.team6038.com",
    description:
      "Match scouting, team tracking, pit notes, and cleaner event-day coordination for FRC teams.",
    icon: Globe,
    href: "https://scouting.team6038.com",
    cta: "Visit Platform",
    highlights: [
      "Live scouting flow",
      "Centralized team data",
      "Built by Team 6038",
    ],
  },
  {
    title: "FRC Scouting Pro",
    subtitle: "Chrome Extension",
    description:
      "A faster scouting workflow inside the browser for teams that want quicker access to data and a smoother scouting routine.",
    icon: Chrome,
    href: "https://chromewebstore.google.com/detail/frc-scouting-pro/bbahpbkigemhdgjhlmconmlkjnoflehp",
    cta: "Open Chrome Store",
    highlights: [
      "Quick browser access",
      "Faster data lookup",
      "Made by Team 6038",
    ],
  },
];

export function Products() {
  return (
    <section className="bg-background pt-28 pb-20 md:pt-32 md:pb-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 max-w-3xl text-center md:mb-16 md:text-left"
        >
          <Badge className="mb-5 bg-primary text-primary-foreground">
            Team 6038 Products
          </Badge>
          <h1 className="mb-6 font-heading text-4xl font-bold leading-none sm:text-5xl md:text-7xl">
            OUR <span className="text-primary">PRODUCTS</span>
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            Team 6038 builds tools that help FRC teams scout smarter, move
            faster, and stay organized during competition.
          </p>
        </motion.div>

        <div className="mb-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12 }}
            >
              <Card className="h-full overflow-hidden border border-primary/15 bg-gradient-to-br from-secondary/55 via-background to-secondary/30 shadow-[0_20px_60px_rgba(8,22,58,0.35)]">
                <CardContent className="p-6 sm:p-8 md:p-10">
                  <div className="mb-8 flex items-start justify-between gap-6">
                    <div>
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/14">
                        <product.icon className="h-7 w-7 text-blue-100" />
                      </div>
                      <p className="mb-3 break-words text-xs uppercase tracking-[0.24em] text-blue-200/80 sm:text-sm sm:tracking-[0.28em]">
                        {product.subtitle}
                      </p>
                      <h2 className="mb-4 font-heading text-2xl font-bold sm:text-3xl md:text-4xl">
                        {product.title}
                      </h2>
                      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="mb-8 grid gap-3 sm:grid-cols-3">
                    {product.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="rounded-2xl border border-primary/15 bg-primary/8 px-4 py-4 text-sm text-blue-50"
                      >
                        {highlight}
                      </div>
                    ))}
                  </div>

                  <a
                    href={product.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
                  >
                    {product.cta} <ArrowUpRight className="h-4 w-4" />
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid gap-4 md:grid-cols-3"
        >
          <div className="rounded-2xl border border-primary/12 bg-secondary/35 p-5">
            <LineChart className="mb-4 h-6 w-6 text-primary" />
            <h3 className="mb-2 text-lg font-bold">Scouting Focused</h3>
            <p className="text-sm text-muted-foreground">
              Built around real event usage instead of generic dashboards.
            </p>
          </div>
          <div className="rounded-2xl border border-primary/12 bg-secondary/35 p-5">
            <Users className="mb-4 h-6 w-6 text-primary" />
            <h3 className="mb-2 text-lg font-bold">Team Ready</h3>
            <p className="text-sm text-muted-foreground">
              Designed to help mentors and students work from the same data.
            </p>
          </div>
          <div className="rounded-2xl border border-primary/12 bg-secondary/35 p-5">
            <Chrome className="mb-4 h-6 w-6 text-primary" />
            <h3 className="mb-2 text-lg font-bold">Browser Friendly</h3>
            <p className="text-sm text-muted-foreground">
              Quick access tools for scouting workflows without extra friction.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
