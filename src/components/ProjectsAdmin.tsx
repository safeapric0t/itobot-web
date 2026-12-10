import { useMemo, useState, type FormEvent } from "react";
import {
  FolderKanban,
  GripVertical,
  Images,
  PenSquare,
  Plus,
  Trash2,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";

import { ImageDropzone } from "@/components/ImageDropzone";
import { SiteContentEditor } from "@/components/SiteContentEditor";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { useTranslations } from "@/i18n/I18nProvider";
import { type ProjectItem, type UploadedAsset, useProjects } from "@/lib/projects";

interface ProjectFormState {
  slug: string;
  titleTr: string;
  titleEn: string;
  summaryTr: string;
  summaryEn: string;
  contentTr: string;
  contentEn: string;
  coverImage: string;
  coverImagePath: string;
  gallery: UploadedAsset[];
  publishedAt: string;
  tags: string;
  featured: boolean;
  published: boolean;
}

const emptyForm: ProjectFormState = {
  slug: "",
  titleTr: "",
  titleEn: "",
  summaryTr: "",
  summaryEn: "",
  contentTr: "",
  contentEn: "",
  coverImage: "",
  coverImagePath: "",
  gallery: [],
  publishedAt: new Date().toISOString().slice(0, 10),
  tags: "",
  featured: false,
  published: true,
};

function projectToForm(project: ProjectItem): ProjectFormState {
  return {
    slug: project.slug,
    titleTr: project.title.tr,
    titleEn: project.title.en,
    summaryTr: project.summary.tr,
    summaryEn: project.summary.en,
    contentTr: project.content.tr,
    contentEn: project.content.en,
    coverImage: project.coverImage,
    coverImagePath: project.coverImagePath ?? "",
    gallery: project.gallery.map((url, index) => ({
      url,
      path: project.galleryImagePaths?.[index] ?? "",
    })),
    publishedAt: project.publishedAt,
    tags: project.tags.join(", "),
    featured: project.featured,
    published: project.published,
  };
}

export function ProjectsAdmin() {
  const [activeView, setActiveView] = useState<"content" | "projects">("content");
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectFormState>(emptyForm);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const [isUploadingGallery, setIsUploadingGallery] = useState(false);
  const [draggingGalleryIndex, setDraggingGalleryIndex] = useState<number | null>(null);
  const { messages } = useTranslations();
  const {
    projects,
    supabaseConfigured,
    isAdminAuthenticated,
    openLogin,
    logout,
    addProject,
    updateProject,
    deleteProject,
    uploadImages,
  } = useProjects();

  const sortedProjects = useMemo(
    () =>
      [...projects].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      ),
    [projects],
  );

  if (!isAdminAuthenticated) {
    return (
      <section className="bg-background pb-24 pt-28 md:pt-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl rounded-[2rem] border border-primary/15 bg-card/80 p-8 text-center">
            <h1 className="mb-4 font-heading text-3xl font-bold">
              {messages.admin.restrictedTitle}
            </h1>
            <p className="mb-6 text-muted-foreground">
              {messages.admin.restrictedDescription}
            </p>
            <Button onClick={openLogin}>{messages.admin.openLoginAction}</Button>
          </div>
        </div>
      </section>
    );
  }

  const resetForm = () => {
    setEditingProjectId(null);
    setForm(emptyForm);
    setError("");
  };

  const handleCoverUpload = async (files: File[]) => {
    setError("");
    setIsUploadingCover(true);

    try {
      const [asset] = await uploadImages(files.slice(0, 1));

      if (!asset) {
        return;
      }

      setForm((current) => ({
        ...current,
        coverImage: asset.url,
        coverImagePath: asset.path,
      }));
    } catch {
      setError(messages.admin.uploadError);
    } finally {
      setIsUploadingCover(false);
    }
  };

  const handleGalleryUpload = async (files: File[]) => {
    setError("");
    setIsUploadingGallery(true);

    try {
      const assets = await uploadImages(files);
      setForm((current) => ({
        ...current,
        gallery: [...current.gallery, ...assets],
      }));
    } catch {
      setError(messages.admin.uploadError);
    } finally {
      setIsUploadingGallery(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.slug.trim() ||
      !form.titleTr.trim() ||
      !form.titleEn.trim() ||
      !form.summaryTr.trim() ||
      !form.summaryEn.trim() ||
      !form.coverImage.trim()
    ) {
      setError(messages.admin.validationError);
      return;
    }

    const payload = {
      slug: form.slug.trim(),
      title: {
        tr: form.titleTr.trim(),
        en: form.titleEn.trim(),
      },
      summary: {
        tr: form.summaryTr.trim(),
        en: form.summaryEn.trim(),
      },
      content: {
        tr: form.contentTr.trim(),
        en: form.contentEn.trim(),
      },
      coverImage: form.coverImage.trim(),
      coverImagePath: form.coverImagePath.trim(),
      gallery: form.gallery.map((asset) => asset.url),
      galleryImagePaths: form.gallery.map((asset) => asset.path),
      publishedAt: form.publishedAt,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      featured: form.featured,
      published: form.published,
    };

    const slugConflict = projects.some(
      (project) =>
        project.slug === payload.slug && project.id !== editingProjectId,
    );

    if (slugConflict) {
      setError(messages.admin.slugError);
      return;
    }

    setIsSaving(true);

    try {
      if (editingProjectId) {
        await updateProject(editingProjectId, payload);
      } else {
        await addProject(payload);
      }

      resetForm();
    } catch {
      setError(messages.admin.persistenceError);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-primary/80">
              {messages.admin.panelBadge}
            </p>
            <h1 className="mb-4 font-heading text-4xl font-bold sm:text-5xl">
              {messages.admin.panelTitle}
            </h1>
            <p className="text-muted-foreground">
              {messages.admin.panelDescription}
            </p>
          </div>

          <div className="flex gap-3">
            {activeView === "projects" ? (
              <Button variant="outline" onClick={resetForm}>
                <Plus className="h-4 w-4" />
                {messages.admin.newProjectAction}
              </Button>
            ) : null}
            <Button variant="secondary" onClick={logout}>
              {messages.admin.logoutAction}
            </Button>
          </div>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: messages.admin.statProjects,
              value: projects.length,
              icon: FolderKanban,
            },
            {
              label: messages.admin.statTeamMembers,
              value: messages.team.categories.reduce(
                (count, category) => count + category.members.length,
                0,
              ),
              icon: UsersRound,
            },
            {
              label: messages.admin.statGalleryImages,
              value: messages.gallery.images.length,
              icon: Images,
            },
          ].map((stat) => (
            <AdminStatCard key={stat.label} {...stat} />
          ))}
        </div>

        <div
          role="tablist"
          aria-label={messages.admin.panelTitle}
          className="mb-8 flex w-fit max-w-full gap-1 overflow-x-auto rounded-2xl border border-primary/12 bg-card/60 p-1.5"
        >
          <AdminTab
            active={activeView === "content"}
            icon={UsersRound}
            label={messages.admin.dashboardContent}
            onClick={() => setActiveView("content")}
          />
          <AdminTab
            active={activeView === "projects"}
            icon={FolderKanban}
            label={messages.admin.dashboardProjects}
            onClick={() => setActiveView("projects")}
          />
        </div>

        {activeView === "content" ? (
          <SiteContentEditor />
        ) : (
        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-primary/15 bg-card/80 p-6 sm:p-8"
          >
            <div className="mb-6">
              <h2 className="font-heading text-2xl font-bold">
                {editingProjectId
                  ? messages.admin.editProjectTitle
                  : messages.admin.createProjectTitle}
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {messages.admin.form.slug}
                </label>
                <Input
                  value={form.slug}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, slug: event.target.value }))
                  }
                  placeholder="robot-design-season-2026"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {messages.admin.form.publishedAt}
                </label>
                <Input
                  type="date"
                  value={form.publishedAt}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      publishedAt: event.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {messages.admin.form.titleTr}
                </label>
                <Input
                  value={form.titleTr}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, titleTr: event.target.value }))
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {messages.admin.form.titleEn}
                </label>
                <Input
                  value={form.titleEn}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, titleEn: event.target.value }))
                  }
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {messages.admin.form.summaryTr}
                </label>
                <Textarea
                  value={form.summaryTr}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      summaryTr: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {messages.admin.form.summaryEn}
                </label>
                <Textarea
                  value={form.summaryEn}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      summaryEn: event.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {messages.admin.form.contentTr}
                </label>
                <Textarea
                  className="min-h-40"
                  value={form.contentTr}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      contentTr: event.target.value,
                    }))
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {messages.admin.form.contentEn}
                </label>
                <Textarea
                  className="min-h-40"
                  value={form.contentEn}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      contentEn: event.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <label className="text-sm font-medium">
                {messages.admin.form.coverImage}
              </label>
              <ImageDropzone
                title={messages.admin.coverDropTitle}
                description={messages.admin.coverDropDescription}
                disabled={!supabaseConfigured || isUploadingCover || isSaving}
                onFilesSelected={handleCoverUpload}
              />
              {form.coverImage ? (
                <div className="overflow-hidden rounded-2xl border border-primary/12">
                  <img
                    src={form.coverImage}
                    alt="Cover preview"
                    className="h-48 w-full object-cover"
                  />
                </div>
              ) : null}
            </div>

            <div className="mt-4 space-y-3">
              <label className="text-sm font-medium">
                {messages.admin.form.gallery}
              </label>
              <ImageDropzone
                title={messages.admin.galleryDropTitle}
                description={messages.admin.galleryDropDescription}
                multiple
                disabled={!supabaseConfigured || isUploadingGallery || isSaving}
                onFilesSelected={handleGalleryUpload}
              />
              {form.gallery.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  {form.gallery.map((asset, index) => (
                    <div
                      key={`${asset.url}-${index}`}
                      draggable
                      onDragStart={() => setDraggingGalleryIndex(index)}
                      onDragOver={(event) => event.preventDefault()}
                      onDrop={(event) => {
                        event.preventDefault();
                        if (draggingGalleryIndex === null || draggingGalleryIndex === index) {
                          return;
                        }

                        setForm((current) => {
                          const reordered = [...current.gallery];
                          const [moved] = reordered.splice(draggingGalleryIndex, 1);
                          reordered.splice(index, 0, moved);
                          return { ...current, gallery: reordered };
                        });
                        setDraggingGalleryIndex(null);
                      }}
                      onDragEnd={() => setDraggingGalleryIndex(null)}
                      className={`relative cursor-move overflow-hidden rounded-2xl border border-primary/12 transition-opacity ${
                        draggingGalleryIndex === index ? "opacity-40" : "opacity-100"
                      }`}
                    >
                      <div className="absolute left-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background/80">
                        <GripVertical className="h-4 w-4" />
                      </div>
                      <img
                        src={asset.url}
                        alt={`Gallery ${index + 1}`}
                        className="h-28 w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((current) => ({
                            ...current,
                            gallery: current.gallery.filter(
                              (_, galleryIndex) => galleryIndex !== index,
                            ),
                          }))
                        }
                        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-background/80"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {messages.admin.form.tags}
                </label>
                <Input
                  value={form.tags}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, tags: event.target.value }))
                  }
                  placeholder="FRC, Build, Design"
                />
              </div>

              <div className="flex items-end gap-6 pb-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        featured: event.target.checked,
                      }))
                    }
                  />
                  {messages.admin.form.featured}
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        published: event.target.checked,
                      }))
                    }
                  />
                  {messages.admin.form.published}
                </label>
              </div>
            </div>

            {error ? (
              <p className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}

            {!supabaseConfigured ? (
              <p className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-100">
                {messages.admin.supabaseWarning}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="submit" disabled={isSaving}>
                {editingProjectId
                  ? messages.admin.updateAction
                  : messages.admin.saveAction}
              </Button>
              <Button type="button" variant="outline" onClick={resetForm}>
                {messages.admin.resetAction}
              </Button>
            </div>
          </form>

          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold">
              {messages.admin.projectListTitle}
            </h2>

            {sortedProjects.length === 0 ? (
              <div className="rounded-[2rem] border border-dashed border-primary/20 px-6 py-10 text-center text-muted-foreground">
                {messages.admin.emptyProjects}
              </div>
            ) : null}

            {sortedProjects.map((project) => (
              <Card
                key={project.id}
                className="overflow-hidden border border-primary/12 bg-card/75"
              >
                <img
                  src={project.coverImage}
                  alt={project.title.tr}
                  className="h-44 w-full object-cover"
                />
                <CardContent className="p-5">
                  <div className="mb-2 flex flex-wrap gap-2">
                    <span className="rounded-full bg-secondary/70 px-3 py-1 text-xs">
                      {project.published
                        ? messages.admin.statusPublished
                        : messages.admin.statusDraft}
                    </span>
                    {project.featured ? (
                      <span className="rounded-full bg-primary/15 px-3 py-1 text-xs text-primary">
                        {messages.admin.statusFeatured}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mb-2 font-heading text-xl font-bold">
                    {project.title.tr}
                  </h3>
                  <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                    {project.summary.tr}
                  </p>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEditingProjectId(project.id);
                        setForm(projectToForm(project));
                        setError("");
                      }}
                    >
                      <PenSquare className="h-4 w-4" />
                      {messages.admin.editAction}
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={async () => {
                        await deleteProject(project);
                        if (editingProjectId === project.id) {
                          resetForm();
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                      {messages.admin.deleteAction}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}

function AdminStatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-primary/12 bg-card/60 p-5">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 font-heading text-3xl font-bold">{value}</p>
      </div>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </span>
    </div>
  );
}

function AdminTab({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
        active
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-muted-foreground hover:bg-primary/10 hover:text-foreground"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}
