import { useEffect, useState } from "react";
import { Check, GripVertical, Plus, RotateCcw, Save, Trash2 } from "lucide-react";

import { ImageDropzone } from "@/components/ImageDropzone";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { useTranslations } from "@/i18n/I18nProvider";
import { type Locale } from "@/i18n/config";
import { resources } from "@/i18n/resources";
import {
  isManagedContentValue,
  managedContentSections,
  type ManagedContentSection,
} from "@/lib/siteContent";
import { useProjects, type UploadedAsset } from "@/lib/projects";

function sectionLabel(
  section: ManagedContentSection,
  labels: {
    about: string;
    tasarGelistir: string;
    gallery: string;
    competitionMenu: string;
  },
) {
  return labels[section];
}

type EditableValue =
  | string
  | number
  | boolean
  | null
  | EditableValue[]
  | { [key: string]: EditableValue };

function humanizeKey(key: string) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/^./, (character) => character.toUpperCase());
}

function createEmptyValue(template: EditableValue): EditableValue {
  if (Array.isArray(template)) {
    return [];
  }

  if (typeof template === "object" && template !== null) {
    return Object.fromEntries(
      Object.entries(template).map(([key, value]) => [
        key,
        createEmptyValue(value),
      ]),
    );
  }

  if (typeof template === "boolean") {
    return false;
  }

  if (typeof template === "number") {
    return 0;
  }

  return "";
}

function updateAtPath(
  current: EditableValue,
  path: (string | number)[],
  nextValue: EditableValue,
): EditableValue {
  if (path.length === 0) {
    return nextValue;
  }

  const [key, ...remainingPath] = path;

  if (Array.isArray(current) && typeof key === "number") {
    return current.map((item, index) =>
      index === key ? updateAtPath(item, remainingPath, nextValue) : item,
    );
  }

  if (typeof current === "object" && current !== null && typeof key === "string") {
    return {
      ...current,
      [key]: updateAtPath(current[key], remainingPath, nextValue),
    };
  }

  return current;
}

function ContentField({
  name,
  value,
  onChange,
  addLabel,
  removeLabel,
}: {
  name: string;
  value: EditableValue;
  onChange: (value: EditableValue) => void;
  addLabel: string;
  removeLabel: string;
}) {
  const label = humanizeKey(name);

  if (Array.isArray(value)) {
    return (
      <details className="rounded-xl border border-primary/10 bg-background/35 p-3">
        <summary className="cursor-pointer list-none font-semibold">
          <span className="inline-flex items-center gap-2">
            <span>{label}</span>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
              {value.length}
            </span>
          </span>
        </summary>
        <div className="mt-3 space-y-3">
          {value.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-primary/10 bg-card/60 p-3"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-sm font-medium">
                  {label} #{index + 1}
                </p>
                <button
                  type="button"
                  aria-label={`${removeLabel} ${label} ${index + 1}`}
                  onClick={() =>
                    onChange(value.filter((_, itemIndex) => itemIndex !== index))
                  }
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-destructive transition-colors hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {removeLabel}
                </button>
              </div>
              <ContentField
                name={typeof item === "object" && item !== null ? "item" : `${name} ${index + 1}`}
                value={item}
                onChange={(nextItem) =>
                  onChange(
                    value.map((currentItem, itemIndex) =>
                      itemIndex === index ? nextItem : currentItem,
                    ),
                  )
                }
                addLabel={addLabel}
                removeLabel={removeLabel}
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              onChange([...value, createEmptyValue(value[0] ?? "")])
            }
            className="inline-flex items-center gap-2 rounded-lg border border-primary/20 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
          >
            <Plus className="h-4 w-4" />
            {addLabel}
          </button>
        </div>
      </details>
    );
  }

  if (typeof value === "object" && value !== null) {
    return (
      <details className="rounded-xl border border-primary/10 bg-background/35 p-3">
        <summary className="cursor-pointer font-semibold">{label}</summary>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {Object.entries(value).map(([key, child]) => (
            <ContentField
              key={key}
              name={key}
              value={child}
              onChange={(nextChild) =>
                onChange({ ...value, [key]: nextChild })
              }
              addLabel={addLabel}
              removeLabel={removeLabel}
            />
          ))}
        </div>
      </details>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="flex items-center justify-between gap-3 rounded-xl border border-primary/10 bg-background/35 px-3 py-3 text-sm">
        <span className="font-medium">{label}</span>
        <input
          type="checkbox"
          checked={value}
          onChange={(event) => onChange(event.target.checked)}
          className="h-4 w-4 accent-primary"
        />
      </label>
    );
  }

  const stringValue = value === null ? "" : String(value);
  const isLongText =
    stringValue.length > 100 ||
    ["description", "summary", "paragraphs", "achievements"].includes(name);
  const isImageField = /image|^src$|logo|cover/i.test(name);

  return (
    <label className="block space-y-2 text-sm">
      <span className="font-medium">{label}</span>
      {isLongText ? (
        <Textarea
          value={stringValue}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-24"
        />
      ) : (
        <input
          type={typeof value === "number" ? "number" : "text"}
          value={stringValue}
          onChange={(event) =>
            onChange(
              typeof value === "number"
                ? Number(event.target.value)
                : event.target.value,
            )
          }
          className="h-10 w-full rounded-xl border border-primary/15 bg-background px-3 text-sm outline-none transition-colors focus:border-primary"
        />
      )}
      {isImageField && stringValue ? (
        <img
          src={stringValue}
          alt=""
          className="h-24 w-full rounded-lg border border-primary/10 object-cover"
        />
      ) : null}
    </label>
  );
}

function GalleryImageManager({
  value,
  onChange,
  removeLabel,
}: {
  value: EditableValue[];
  onChange: (value: EditableValue[]) => void;
  removeLabel: string;
}) {
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);

  const reorder = (targetIndex: number) => {
    if (draggingIndex === null || draggingIndex === targetIndex) {
      return;
    }

    const reordered = [...value];
    const [moved] = reordered.splice(draggingIndex, 1);
    reordered.splice(targetIndex, 0, moved);
    onChange(reordered);
    setDraggingIndex(null);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {value.map((item, index) => {
        if (typeof item !== "object" || item === null || Array.isArray(item)) {
          return null;
        }

        const image = item as Record<string, EditableValue>;
        const src = typeof image.src === "string" ? image.src : "";
        const title =
          typeof image.title === "string" ? image.title : `#${index + 1}`;

        return (
          <div
            key={`${src}-${index}`}
            draggable
            onDragStart={() => setDraggingIndex(index)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              reorder(index);
            }}
            onDragEnd={() => setDraggingIndex(null)}
            className={`overflow-hidden rounded-2xl border border-primary/12 bg-card/70 transition-opacity ${
              draggingIndex === index ? "opacity-40" : "opacity-100"
            }`}
          >
            {src ? (
              <img
                src={src}
                alt=""
                className="h-36 w-full object-cover"
                draggable={false}
              />
            ) : (
              <div className="flex h-36 items-center justify-center bg-secondary/30 text-sm text-muted-foreground">
                {title}
              </div>
            )}
            <div className="space-y-3 p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <GripVertical className="h-4 w-4 shrink-0 cursor-move text-primary" />
                  <span className="truncate text-sm font-semibold">{title}</span>
                </div>
                <button
                  type="button"
                  aria-label={`${removeLabel} ${title}`}
                  onClick={() =>
                    onChange(value.filter((_, itemIndex) => itemIndex !== index))
                  }
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <ContentField
                name="src"
                value={image.src ?? ""}
                onChange={(nextSrc) =>
                  onChange(
                    value.map((currentItem, itemIndex) =>
                      itemIndex === index
                        ? { ...image, src: nextSrc }
                        : currentItem,
                    ),
                  )
                }
                addLabel="Add"
                removeLabel={removeLabel}
              />
              <ContentField
                name="title"
                value={image.title ?? ""}
                onChange={(nextTitle) =>
                  onChange(
                    value.map((currentItem, itemIndex) =>
                      itemIndex === index
                        ? { ...image, title: nextTitle }
                        : currentItem,
                    ),
                  )
                }
                addLabel="Add"
                removeLabel={removeLabel}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function SiteContentEditor() {
  const { locale, messages } = useTranslations();
  const {
    siteContent,
    siteContentLoaded,
    siteContentError,
    supabaseConfigured,
    uploadImages,
    saveSiteContent,
  } = useProjects();
  const [section, setSection] = useState<ManagedContentSection>("about");
  const [contentLocale, setContentLocale] = useState<Locale>(locale);
  const [draft, setDraft] = useState("");
  const [uploadedAssets, setUploadedAssets] = useState<UploadedAsset[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const savedValue =
    siteContent[contentLocale][section] ?? resources[contentLocale][section];
  let draftValue: EditableValue | null = null;
  try {
    draftValue = JSON.parse(draft) as EditableValue;
  } catch {
    draftValue = null;
  }

  const setDraftValue = (value: EditableValue) => {
    setDraft(JSON.stringify(value, null, 2));
    setError("");
    setNotice("");
  };

  useEffect(() => {
    setDraft(JSON.stringify(savedValue, null, 2));
    setUploadedAssets([]);
    setError("");
  }, [savedValue]);

  const handleSave = async () => {
    setError("");
    setNotice("");

    let parsedContent: unknown;
    try {
      parsedContent = JSON.parse(draft);
    } catch {
      setError(messages.admin.contentInvalidJson);
      return;
    }

    if (!isManagedContentValue(contentLocale, section, parsedContent)) {
      setError(messages.admin.contentInvalidShape);
      return;
    }

    setIsSaving(true);
    try {
      await saveSiteContent(contentLocale, section, parsedContent);
      setNotice(messages.admin.contentSaved);
    } catch {
      setError(messages.admin.contentSaveError);
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (files: File[]) => {
    setError("");
    setNotice("");

    try {
      const assets = await uploadImages(files);
      setUploadedAssets((current) => [...current, ...assets]);

      if (section === "gallery" && draftValue && typeof draftValue === "object" && !Array.isArray(draftValue)) {
        const images = draftValue.images;
        if (Array.isArray(images)) {
          const newImages = assets.map((asset) => ({
            src: asset.url,
            alt: "",
            title: "",
            category: "competition",
            size: "md",
          }));
          setDraftValue({ ...draftValue, images: [...images, ...newImages] });
        }
      }
    } catch {
      setError(messages.admin.contentUploadError);
    }
  };

  const resetDraft = () => {
    setDraft(JSON.stringify(savedValue, null, 2));
    setError("");
    setNotice("");
  };

  const selectSection = (nextSection: ManagedContentSection) => {
    setSection(nextSection);
    setError("");
    setNotice("");
  };

  const selectLocale = (nextLocale: Locale) => {
    setContentLocale(nextLocale);
    setError("");
    setNotice("");
  };

  const sections = managedContentSections.map((item) => ({
    id: item,
    label: sectionLabel(item, {
      about: messages.admin.contentSectionAbout,
      tasarGelistir: messages.admin.contentSectionDesign,
      gallery: messages.admin.contentSectionGallery,
      competitionMenu: messages.admin.contentSectionCompetitionMenu,
    }),
  }));

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-primary/15 bg-card/75 p-6 sm:p-8">
        <div className="mb-7 max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            {messages.admin.dashboardContent}
          </p>
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            {messages.admin.contentEditorTitle}
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {messages.admin.contentEditorDescription}
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {sections.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectSection(item.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                section === item.id
                  ? "border-primary/40 bg-primary/15 text-primary"
                  : "border-primary/10 bg-secondary/20 text-muted-foreground hover:border-primary/30 hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <label className="text-sm font-semibold" id="admin-content-language">
            {messages.admin.contentLanguageLabel}
          </label>
          <div
            role="group"
            aria-labelledby="admin-content-language"
            className="flex rounded-full border border-primary/15 bg-background/60 p-1"
          >
            {(["tr", "en"] as const).map((language) => (
              <button
                key={language}
                type="button"
                onClick={() => selectLocale(language)}
                aria-pressed={contentLocale === language}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold uppercase transition-colors ${
                  contentLocale === language
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {language}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-3 text-sm text-muted-foreground">
          {messages.admin.contentEditorHelp}
        </p>
        {draftValue && typeof draftValue === "object" && !Array.isArray(draftValue) ? (
          <div className="space-y-3">
            {Object.entries(draftValue).map(([key, value]) => (
              section === "gallery" && key === "images" && Array.isArray(value) ? (
                <div key={key} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">Görüntüler</p>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
                      {value.length}
                    </span>
                  </div>
                  <GalleryImageManager
                    value={value}
                    onChange={(nextImages) =>
                      setDraftValue({ ...draftValue, [key]: nextImages })
                    }
                    removeLabel={messages.admin.contentRemoveItem}
                  />
                </div>
              ) : (
                <ContentField
                  key={key}
                  name={key}
                  value={value}
                  onChange={(nextValue) =>
                    setDraftValue({ ...draftValue, [key]: nextValue })
                  }
                  addLabel={messages.admin.contentAddItem}
                  removeLabel={messages.admin.contentRemoveItem}
                />
              )
            ))}
          </div>
        ) : (
          <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {messages.admin.contentInvalidJson}
          </p>
        )}

        <details className="mt-5 rounded-xl border border-primary/10 bg-background/35 p-4">
          <summary className="cursor-pointer text-sm font-semibold">
            {messages.admin.contentRawEditor}
          </summary>
          <Textarea
            aria-label={`${sectionLabel(section, {
              about: messages.admin.contentSectionAbout,
              tasarGelistir: messages.admin.contentSectionDesign,
              gallery: messages.admin.contentSectionGallery,
              competitionMenu: messages.admin.contentSectionCompetitionMenu,
            })} (${contentLocale.toUpperCase()})`}
            spellCheck={false}
            className="mt-3 min-h-64 resize-y font-mono text-xs leading-6 sm:text-sm"
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              setError("");
              setNotice("");
            }}
          />
        </details>

        {error ? (
          <p role="alert" className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </p>
        ) : null}
        {notice ? (
          <p role="status" className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            <Check className="h-4 w-4" />
            {notice}
          </p>
        ) : null}

        {!supabaseConfigured ? (
          <p className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
            {messages.admin.supabaseWarning}
          </p>
        ) : null}
        {siteContentError ? (
          <p className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
            {messages.admin.contentLoadError} {messages.admin.contentMigrationHint}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            type="button"
            onClick={() => void handleSave()}
            disabled={
              isSaving ||
              !siteContentLoaded ||
              !supabaseConfigured ||
              Boolean(siteContentError)
            }
          >
            <Save className="h-4 w-4" />
            {isSaving ? messages.projects.loading : messages.admin.contentSave}
          </Button>
          <Button type="button" variant="outline" onClick={resetDraft}>
            <RotateCcw className="h-4 w-4" />
            {messages.admin.contentReset}
          </Button>
        </div>
      </div>

      <div className="rounded-[2rem] border border-primary/15 bg-card/60 p-6 sm:p-8">
        <h3 className="mb-2 font-heading text-xl font-bold">
          {messages.admin.contentUploadTitle}
        </h3>
        <p className="mb-4 text-sm leading-6 text-muted-foreground">
          {messages.admin.contentUploadDescription}
        </p>
        <ImageDropzone
          title={messages.admin.contentUploadTitle}
          description={messages.admin.contentUploadDescription}
          multiple
          disabled={!supabaseConfigured}
          onFilesSelected={handleImageUpload}
        />
        {uploadedAssets.length > 0 ? (
          <div className="mt-5">
            <h4 className="mb-3 text-sm font-semibold">
              {messages.admin.contentImageUrls}
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {uploadedAssets.map((asset) => (
                <label key={asset.path} className="space-y-2 text-xs">
                  <img
                    src={asset.url}
                    alt=""
                    className="h-28 w-full rounded-xl border border-primary/10 object-cover"
                  />
                  <input
                    readOnly
                    value={asset.url}
                    onFocus={(event) => event.currentTarget.select()}
                    className="w-full rounded-lg border border-primary/15 bg-background px-3 py-2 text-muted-foreground outline-none focus:border-primary"
                  />
                </label>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
