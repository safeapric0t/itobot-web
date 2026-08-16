import {
  ArrowUpRight,
  Chrome,
  Globe,
  LineChart,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "@/i18n/I18nProvider";

const productIcons = {
  "scouting-platform": Globe,
  "frc-scouting-pro": Chrome,
} as const;

const benefitIcons = {
  "scouting-focused": LineChart,
  "team-ready": Users,
  "browser-friendly": Chrome,
} as const;

export function Products() {
  const { messages } = useTranslations();
  const products = messages.products;

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 max-w-3xl text-center md:mb-16 md:text-left"
        >
          <Badge className="mb-5 bg-primary text-primary-foreground">
            {products.badge}
          </Badge>
          <h1 className="mb-6 font-heading text-4xl font-bold leading-none sm:text-5xl md:text-7xl">
            {products.title}{" "}
            <span className="text-primary">{products.highlight}</span>
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            {products.description}
          </p>
        </motion.div>

        <div className="mb-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {products.items.map((product, index) => {
            const Icon = productIcons[product.id as keyof typeof productIcons] ?? Globe;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.12 }}
              >
                <Card className="h-full overflow-hidden border border-primary/15 bg-gradient-to-br from-secondary/55 via-background to-secondary/30 shadow-[0_20px_60px_rgba(8,22,58,0.35)]">
                  <CardContent className="p-6 sm:p-8 md:p-10">
                    <div className="mb-8 flex items-start justify-between gap-6">
                      <div>
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/14">
                          <Icon className="h-7 w-7 text-blue-100" />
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
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid gap-4 md:grid-cols-3"
        >
          {products.benefits.map((benefit) => {
            const Icon = benefitIcons[benefit.id as keyof typeof benefitIcons] ?? Globe;

            return (
              <div
                key={benefit.id}
                className="rounded-2xl border border-primary/12 bg-secondary/35 p-5"
              >
                <Icon className="mb-4 h-6 w-6 text-primary" />
                <h3 className="mb-2 text-lg font-bold">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
