import { CheckCircle2, Code2, Trophy, Lightbulb, Wrench } from "lucide-react";
import { motion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/i18n/I18nProvider";

const processIcons = [Lightbulb, Wrench, Code2, CheckCircle2] as const;

export function TasarGelistir() {
  const { messages } = useTranslations();
  const page = messages.tasarGelistir;

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-16 overflow-hidden rounded-[2rem] border border-primary/20 bg-card/70 px-6 py-14 text-center sm:px-10 sm:py-16 lg:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative">
            <Badge className="mb-5 border border-primary/20 bg-primary/15 text-primary">
              {page.badge}
            </Badge>
            <h1 className="mb-5 font-hero text-3xl font-bold italic leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
              {page.title} <span className="text-primary">{page.highlight}</span>
            </h1>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {page.description}
            </p>
          </div>
        </motion.header>

        <section className="mb-20" aria-labelledby="tg-process-heading">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              {page.badge}
            </p>
            <h2
              id="tg-process-heading"
              className="mb-4 font-heading text-3xl font-bold sm:text-4xl md:text-5xl"
            >
              {page.processTitle}{" "}
              <span className="text-primary">{page.processHighlight}</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {page.processDescription}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {page.processSteps.map((step, index) => {
              const Icon = processIcons[index] ?? CheckCircle2;

              return (
                <motion.article
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="rounded-2xl border border-primary/12 bg-card/65 p-6 transition-colors hover:border-primary/30"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-heading text-sm font-bold tracking-[0.2em] text-primary">
                      0{index + 1}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </span>
                  </div>
                  <h3 className="mb-3 font-heading text-xl font-bold">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="mb-20" aria-labelledby="tg-gallery-heading">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2
              id="tg-gallery-heading"
              className="mb-4 font-heading text-3xl font-bold sm:text-4xl md:text-5xl"
            >
              {page.galleryTitle}{" "}
              <span className="text-primary">{page.galleryHighlight}</span>
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {page.galleryDescription}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.galleryImages.map((image, index) => (
              <motion.figure
                key={image.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="overflow-hidden rounded-2xl border border-primary/12 bg-card/70"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </motion.figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="tg-journey-heading">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2
              id="tg-journey-heading"
              className="mb-3 font-heading text-3xl font-bold sm:text-4xl md:text-5xl"
            >
              {page.timelineTitle}{" "}
              <span className="text-primary">{page.timelineHighlight}</span>
            </h2>
            <p className="text-base text-muted-foreground sm:text-lg">
              {page.timelineDescription}
            </p>
          </div>

          <div className="relative mx-auto max-w-3xl">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-4 top-4 w-px bg-gradient-to-b from-primary/70 via-primary/35 to-border"
            />
            <div className="space-y-6">
              {page.timeline.map((item, index) => (
                <motion.article
                  key={`${item.title}-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.12 }}
                  className="relative pl-12"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-7 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-background bg-primary"
                  />
                  <div className="rounded-2xl border border-primary/12 bg-card/70 p-6 sm:p-7">
                    <div className="mb-3 flex items-center gap-3">
                      <Trophy className="h-5 w-5 shrink-0 text-primary" />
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
                          className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
