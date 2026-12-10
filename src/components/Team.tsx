import { Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";

import { useTranslations } from "@/i18n/I18nProvider";

export function Team() {
  const { messages } = useTranslations();
  const team = messages.team;

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-primary">
            ITOBOT 6038
          </p>
          <h1 className="mb-5 font-hero text-3xl font-bold italic leading-tight sm:text-4xl md:text-5xl">
            {team.title} <span className="text-primary">{team.highlight}</span>
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {team.description}
          </p>
        </motion.header>

        <div className="space-y-16">
          {team.categories.map((category, categoryIndex) => (
            <section key={category.title} aria-labelledby={`team-category-${categoryIndex}`}>
              <div className="mb-6 flex items-center gap-4">
                <h2
                  id={`team-category-${categoryIndex}`}
                  className="shrink-0 font-heading text-xl font-bold tracking-wide sm:text-2xl"
                >
                  {category.title}
                </h2>
                <div className="h-px flex-1 bg-primary/15" />
                <span className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
                  {category.members.length}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {category.members.map((member, memberIndex) => (
                  <motion.article
                    key={`${member.name}-${member.image}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(memberIndex * 0.04, 0.2),
                    }}
                    className="group overflow-hidden rounded-2xl border border-primary/12 bg-card/70 transition-colors hover:border-primary/35"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-secondary/30">
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <h3 className="truncate font-heading text-lg font-bold">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {member.role}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        {member.linkedin ? (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${member.name} - ${team.socialLabels.linkedin}`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/15 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                          >
                            <Linkedin className="h-4 w-4" />
                          </a>
                        ) : null}
                        {member.email ? (
                          <a
                            href={`mailto:${member.email}`}
                            aria-label={`${member.name} - ${team.socialLabels.email}`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/15 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                          >
                            <Mail className="h-4 w-4" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
