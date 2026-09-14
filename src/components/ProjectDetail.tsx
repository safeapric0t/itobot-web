import { useEffect, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/Button";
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

export function ProjectDetail() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const { slug } = useParams();
  const { locale, localizedPath, messages } = useTranslations();
  const { getProjectBySlug, isAdminAuthenticated, isLoading } = useProjects();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    setActiveImageIndex(0);
  }, [slug]);

  if (isLoading) {
    return (
      <section className="bg-background pb-24 pt-28 md:pt-32">
        <div className="container mx-auto px-4 text-muted-foreground">
          {messages.projects.loading}
        </div>
      </section>
    );
  }

  if (!project || (!project.published && !isAdminAuthenticated)) {
    return <Navigate replace to={localizedPath("/projects")} />;
  }

  const gallery = project.gallery.length > 0 ? project.gallery : [project.coverImage];
  const nextImage = () =>
    setActiveImageIndex((current) => (current + 1) % gallery.length);
  const previousImage = () =>
    setActiveImageIndex((current) =>
      current === 0 ? gallery.length - 1 : current - 1,
    );

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <Link
          to={localizedPath("/projects")}
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          {messages.projects.backToProjects}
        </Link>

        <div className="mb-8 flex flex-wrap items-center gap-3">
          <Badge className="bg-primary text-primary-foreground">
            {messages.projects.latestLabel}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {formatDate(project.publishedAt, locale)}
          </span>
          {!project.published ? (
            <Badge variant="secondary" className="bg-amber-500/15 text-amber-200">
              {messages.admin.statusDraft}
            </Badge>
          ) : null}
        </div>

        <div className="mb-8 max-w-4xl">
          <h1 className="mb-5 font-hero text-2xl font-bold italic leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
            {getLocalizedProjectText(locale, project.title)}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            {getLocalizedProjectText(locale, project.summary)}
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-primary/15 px-3 py-1 text-xs uppercase tracking-[0.18em] text-blue-100/85"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mb-10 overflow-hidden rounded-[2rem] border border-primary/15 bg-card/80">
          <div className="relative">
            <img
              src={gallery[activeImageIndex]}
              alt={getLocalizedProjectText(locale, project.title)}
              className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[520px]"
            />

            {gallery.length > 1 ? (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80"
                  onClick={previousImage}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            ) : null}
          </div>

          {gallery.length > 1 ? (
            <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4 lg:grid-cols-6">
              {gallery.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    index === activeImageIndex
                      ? "border-primary"
                      : "border-primary/10"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${getLocalizedProjectText(locale, project.title)} ${index + 1}`}
                    className="h-24 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
          <div className="rounded-[2rem] border border-primary/12 bg-secondary/20 p-6 sm:p-8">
            <h2 className="mb-5 font-heading text-2xl font-bold">
              {messages.projects.detailContentTitle}
            </h2>
            <div className="space-y-5 text-base leading-8 text-foreground/88">
              {getLocalizedProjectText(locale, project.content)
                .split("\n\n")
                .map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
          </div>

          <aside className="rounded-[2rem] border border-primary/12 bg-card/70 p-6">
            <h3 className="mb-4 font-heading text-xl font-bold">
              {messages.projects.galleryLabel}
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
              {messages.projects.galleryDescription}
            </p>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div>
                <span className="block text-xs uppercase tracking-[0.22em] text-primary/80">
                  {messages.projects.totalImagesLabel}
                </span>
                <span>{gallery.length}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-[0.22em] text-primary/80">
                  {messages.projects.currentImageLabel}
                </span>
                <span>
                  {activeImageIndex + 1} / {gallery.length}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
