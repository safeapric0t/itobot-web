import { ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "@/i18n/I18nProvider";
import { getLocalizedProjectText, useProjects } from "@/lib/projects";

function formatDate(value: string, locale: string) {
  try {
    return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function Projects() {
  const { locale, localizedPath, messages } = useTranslations();
  const { projects, isLoading, error } = useProjects();
  const publishedProjects = projects.filter((project) => project.published);
  const featuredProject =
    publishedProjects.find((project) => project.featured) ?? publishedProjects[0];
  const remainingProjects = publishedProjects.filter(
    (project) => project.id !== featuredProject?.id,
  );

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-14 max-w-4xl text-center"
        >
          <Badge className="mb-5 bg-primary text-primary-foreground">
            {messages.projects.badge}
          </Badge>
          <h1 className="mb-6 font-heading text-4xl font-bold leading-none sm:text-5xl md:text-7xl">
            {messages.projects.title}{" "}
            <span className="text-primary">{messages.projects.highlight}</span>
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            {messages.projects.description}
          </p>
        </motion.div>

        {error ? (
          <div className="mb-8 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
            {error}
          </div>
        ) : null}

        {isLoading ? (
          <div className="rounded-[2rem] border border-primary/12 px-6 py-16 text-center text-muted-foreground">
            {messages.projects.loading}
          </div>
        ) : null}

        {!isLoading && featuredProject ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 overflow-hidden rounded-[2rem] border border-primary/15 bg-gradient-to-br from-secondary/60 via-background to-secondary/20"
          >
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              <div className="min-h-[320px]">
                <img
                  src={featuredProject.coverImage}
                  alt={getLocalizedProjectText(locale, featuredProject.title)}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-8 md:p-10">
                <div>
                  <div className="mb-5 flex flex-wrap items-center gap-3">
                    <Badge variant="secondary" className="bg-primary/12 text-primary">
                      <Star className="mr-1 h-3.5 w-3.5" />
                      {messages.projects.featuredLabel}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(featuredProject.publishedAt, locale)}
                    </span>
                  </div>

                  <h2 className="mb-4 font-heading text-3xl font-bold sm:text-4xl">
                    {getLocalizedProjectText(locale, featuredProject.title)}
                  </h2>
                  <p className="mb-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {getLocalizedProjectText(locale, featuredProject.summary)}
                  </p>

                  <div className="mb-8 flex flex-wrap gap-2">
                    {featuredProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-primary/15 px-3 py-1 text-xs uppercase tracking-[0.18em] text-blue-100/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={localizedPath(`/projects/${featuredProject.slug}`)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-fit"
                >
                  {messages.projects.readMore} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}

        {!isLoading && remainingProjects.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {remainingProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
              >
                <Link to={localizedPath(`/projects/${project.slug}`)}>
                  <Card className="h-full overflow-hidden border border-primary/12 bg-card/80 transition-transform duration-300 hover:-translate-y-1 hover:border-primary/25">
                    <img
                      src={project.coverImage}
                      alt={getLocalizedProjectText(locale, project.title)}
                      className="h-56 w-full object-cover"
                    />
                    <CardContent className="p-6">
                      <div className="mb-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">
                        {formatDate(project.publishedAt, locale)}
                      </div>
                      <h3 className="mb-3 font-heading text-2xl font-bold">
                        {getLocalizedProjectText(locale, project.title)}
                      </h3>
                      <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {getLocalizedProjectText(locale, project.summary)}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-secondary/70 px-3 py-1 text-xs text-foreground/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : null}

        {!isLoading && publishedProjects.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-primary/20 px-6 py-16 text-center">
            <h2 className="mb-3 font-heading text-2xl font-bold">
              {messages.projects.emptyTitle}
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              {messages.projects.emptyDescription}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
