import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/Button";
import { useTranslations } from "@/i18n/I18nProvider";
import { appRoutes } from "@/i18n/routes";

export function Frc() {
  const { localizedPath, messages } = useTranslations();
  const frc = messages.about.frc;
  const competitionImages = messages.gallery.images.filter(
    (image) =>
      image.category === "competition" &&
      !image.src.toLowerCase().includes("-ai"),
  );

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
            <Badge className="mb-5 border border-primary/20 bg-primary/15 text-primary">
              FIRST Robotics Competition
            </Badge>
            <h1 className="mb-5 font-hero text-3xl font-bold italic leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
              {frc.title} <span className="text-primary">{frc.highlight}</span>
            </h1>
            <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
              {frc.paragraphs[0]}
            </p>
          </div>
        </motion.header>

        <section
          aria-label={frc.title + " " + frc.highlight}
          className="mx-auto mb-20 grid max-w-5xl gap-4 md:grid-cols-2"
        >
          {frc.paragraphs.slice(1).map((paragraph, index) => (
            <motion.article
              key={paragraph}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
              className="rounded-2xl border border-primary/12 bg-card/65 p-6 text-base leading-8 text-muted-foreground"
            >
              {paragraph}
            </motion.article>
          ))}
        </section>

        <section aria-labelledby="frc-gallery-heading" className="mb-16">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              {messages.gallery.featuredLabel}
            </p>
            <h2
              id="frc-gallery-heading"
              className="mb-4 font-heading text-3xl font-bold sm:text-4xl md:text-5xl"
            >
              {messages.gallery.title}{" "}
              <span className="text-primary">{messages.gallery.highlight}</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {messages.gallery.featuredDescription}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {competitionImages.slice(0, 6).map((image, index) => (
              <motion.figure
                key={image.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(index * 0.04, 0.2) }}
                className="overflow-hidden rounded-2xl border border-primary/12 bg-card/70"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                  {image.title}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to={localizedPath(appRoutes.gallery)}
            className={buttonVariants({ className: "h-10 px-4" })}
          >
            {messages.navbar.links.gallery}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to={localizedPath(appRoutes.gallery)}
            className={buttonVariants({
              variant: "outline",
              className: "h-10 px-4",
            })}
          >
            {messages.gallery.title} {messages.gallery.highlight}
          </Link>
        </div>
      </div>
    </section>
  );
}
