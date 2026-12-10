import { ArrowRight, Bot, BookOpenCheck, Code2, Handshake } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

import { buttonVariants } from "@/components/ui/Button";
import { useTranslations } from "@/i18n/I18nProvider";
import { appRoutes } from "@/i18n/routes";

const ftcIcons = [Bot, BookOpenCheck, Code2, Handshake] as const;

export function Ftc() {
  const { locale, localizedPath, messages } = useTranslations();
  const ftc = messages.about.ftc;
  const featureParagraphs = ftc.paragraphs.slice(2);

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-16 overflow-hidden rounded-[2rem] border border-primary/20 bg-card/70 px-6 py-14 sm:px-10 sm:py-16 lg:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-4xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-primary">
              FIRST TECH CHALLENGE
            </p>
            <h1 className="mb-5 font-hero text-3xl font-bold italic leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
              {ftc.title} <span className="text-primary">{ftc.highlight}</span>
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-foreground/90 sm:text-xl">
              {ftc.paragraphs[0]}
            </p>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {ftc.paragraphs[1]}
            </p>
          </div>
        </motion.header>

        <section aria-labelledby="ftc-experience-title">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2
              id="ftc-experience-title"
              className="mb-4 font-heading text-3xl font-bold sm:text-4xl"
            >
              {locale === "tr" ? "FTC'DE" : "ENGINEERING IN"}{" "}
              <span className="text-primary">
                {locale === "tr" ? "MÜHENDİSLİK DENEYİMİ" : "FTC"}
              </span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {featureParagraphs.map((paragraph, index) => {
              const Icon = ftcIcons[index] ?? Bot;

              return (
                <motion.article
                  key={paragraph}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="flex gap-4 rounded-2xl border border-primary/12 bg-card/65 p-5 sm:p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <p className="text-base leading-7 text-muted-foreground">
                    {paragraph}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <Link
            to={localizedPath(appRoutes.gallery)}
            className={buttonVariants({ className: "h-10 px-4" })}
          >
            {messages.navbar.links.gallery}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to={localizedPath(appRoutes.join)}
            className={buttonVariants({
              variant: "outline",
              className: "h-10 px-4",
            })}
          >
            {messages.navbar.join}
          </Link>
        </div>
      </div>
    </section>
  );
}
