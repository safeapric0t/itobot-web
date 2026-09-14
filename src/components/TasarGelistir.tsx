import { ImagePlus, Trophy } from "lucide-react";
import { motion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/i18n/I18nProvider";

const sectionNav = [
  { id: "tg-yarisma", tr: "Yarışma", en: "Competition" },
  { id: "tg-hakkimizda", tr: "Biz Kimiz", en: "Who We Are" },
  { id: "tg-galeri", tr: "Galeri", en: "Gallery" },
  { id: "tg-seruven", tr: "Serüven", en: "Journey" },
] as const;

export function TasarGelistir() {
  const { locale, messages } = useTranslations();
  const page = messages.tasarGelistir;
  const aboutParagraphs = messages.about.team.paragraphs;
  const galleryImages = page.galleryImages ?? [];

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative mb-10"
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-600/20 blur-3xl"
            animate={{ opacity: [0.35, 0.7, 0.35] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="relative rounded-[2rem] bg-gradient-to-r from-fuchsia-600 via-purple-500 to-indigo-600 p-[2px] shadow-[0_0_70px_rgba(168,85,247,0.25)]">
            <div className="rounded-[calc(2rem-2px)] bg-background px-6 py-14 text-center sm:py-16">
              <Badge className="mb-5 h-7 bg-gradient-to-r from-fuchsia-600 to-purple-500 px-3 text-white">
                {page.badge}
              </Badge>
              <h1 className="mb-5 font-hero text-2xl font-bold italic leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
                {page.title}{" "}
                <span className="bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
                  {page.highlight}
                </span>
              </h1>
              <p className="mx-auto max-w-3xl whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
                {page.description}
              </p>
            </div>
          </div>
        </motion.div>

        <nav
          aria-label={locale === "tr" ? "Sayfa içi bölümler" : "On-page sections"}
          className="mb-16 flex flex-wrap items-center justify-center gap-2"
        >
          {sectionNav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full border border-fuchsia-500/25 bg-secondary/20 px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:border-fuchsia-400/60 hover:text-foreground"
            >
              {locale === "tr" ? item.tr : item.en}
            </a>
          ))}
        </nav>

        <motion.div
          id="tg-yarisma"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 scroll-mt-28"
        >
          <h2 className="mb-8 text-center font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
            {page.introTitle}{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
              {page.introHighlight}
            </span>
          </h2>
          <div className="grid gap-6 text-lg leading-relaxed text-muted-foreground md:grid-cols-2">
            {page.introParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="rounded-2xl border border-fuchsia-500/15 bg-secondary/20 p-6"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.div
          id="tg-hakkimizda"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 scroll-mt-28"
        >
          <h2 className="mb-4 text-center font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
            {page.aboutTitle}{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
              {page.aboutHighlight}
            </span>
          </h2>
          <p className="mx-auto mb-8 max-w-3xl text-center text-base text-muted-foreground sm:text-lg">
            {page.aboutLead}
          </p>
          <div className="mx-auto max-w-3xl space-y-5 text-base leading-8 text-foreground/85">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          id="tg-galeri"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 scroll-mt-28"
        >
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-medium uppercase text-primary">
              {page.galleryBadge}
            </p>
            <h2 className="mb-4 font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
              {page.galleryTitle}{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
                {page.galleryHighlight}
              </span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {page.galleryDescription}
            </p>
          </div>

          {galleryImages.length === 0 ? (
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 rounded-2xl border border-dashed border-fuchsia-500/30 bg-secondary/20 px-6 py-12 text-center">
              <ImagePlus className="h-8 w-8 text-fuchsia-300" />
              <p className="font-heading text-xl font-bold">{page.galleryEmptyTitle}</p>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {page.galleryEmptyDescription}
              </p>
              <code className="rounded-md bg-background/80 px-3 py-1 text-xs text-muted-foreground">
                public/assets/images/tasarla-gelistir/
              </code>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((image, index) => (
                <motion.figure
                  key={image.src}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(index * 0.03, 0.3) }}
                  className="overflow-hidden border border-border bg-secondary/20"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="aspect-[4/3] w-full object-cover"
                    loading={index < 6 ? "eager" : "lazy"}
                  />
                </motion.figure>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          id="tg-seruven"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="scroll-mt-28"
        >
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-3 font-heading text-3xl font-bold sm:text-4xl md:text-5xl">
              {page.timelineTitle}{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
                {page.timelineHighlight}
              </span>
            </h2>
            <p className="text-base text-muted-foreground sm:text-lg">
              {page.timelineDescription}
            </p>
          </div>

          <div className="relative mx-auto max-w-3xl">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-4 top-4 w-px bg-gradient-to-b from-fuchsia-500 via-purple-500 to-amber-400"
            />
            <div className="space-y-8">
              {page.timeline.map((item, index) => (
                <motion.div
                  key={`${item.title}-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative pl-12"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-7 h-3 w-3 -translate-x-1/2 rounded-full bg-fuchsia-400 shadow-[0_0_14px_rgba(217,70,239,0.9)]"
                  />
                  <div className="rounded-2xl border border-fuchsia-500/20 bg-secondary/20 p-6 sm:p-7">
                    <div className="mb-3 flex items-center gap-3">
                      <Trophy className="h-5 w-5 shrink-0 text-amber-300" />
                      <h3 className="font-heading text-xl font-bold sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mb-5 text-base leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-amber-200"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
