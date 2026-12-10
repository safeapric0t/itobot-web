import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Locale } from "@/i18n/config";

import type { Database, Json } from "./database.types";
import { isSupabaseConfigured, supabase } from "./supabase";
import {
  emptySiteContent,
  isManagedContentValue,
  parseSiteContent,
  type ManagedContentSection,
  type ManagedContentValue,
  type SiteContent,
} from "./siteContent";

export interface LocalizedProjectText {
  tr: string;
  en: string;
}

export interface UploadedAsset {
  url: string;
  path: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: LocalizedProjectText;
  summary: LocalizedProjectText;
  content: LocalizedProjectText;
  coverImage: string;
  coverImagePath?: string;
  gallery: string[];
  galleryImagePaths?: string[];
  publishedAt: string;
  tags: string[];
  featured: boolean;
  published: boolean;
}

interface AdminCredentials {
  username: string;
  password: string;
}

interface ProjectsContextValue {
  projects: ProjectItem[];
  siteContent: SiteContent;
  siteContentLoaded: boolean;
  siteContentError: string;
  isLoading: boolean;
  error: string;
  supabaseConfigured: boolean;
  isAdminAuthenticated: boolean;
  isLoginOpen: boolean;
  openLogin: () => void;
  closeLogin: () => void;
  login: (credentials: AdminCredentials) => Promise<boolean>;
  logout: () => void;
  addProject: (project: Omit<ProjectItem, "id">) => Promise<void>;
  updateProject: (projectId: string, project: Omit<ProjectItem, "id">) => Promise<void>;
  deleteProject: (project: ProjectItem) => Promise<void>;
  uploadImages: (files: File[]) => Promise<UploadedAsset[]>;
  saveSiteContent: (
    locale: Locale,
    section: ManagedContentSection,
    value: ManagedContentValue,
  ) => Promise<void>;
  getProjectBySlug: (slug: string) => ProjectItem | undefined;
}

type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

const ADMIN_SESSION_KEY = "itobot.projects.admin.session";
const PROJECTS_FUNCTION = "projects-admin";
const SITE_CONTENT_ID = "main";

const seedProjects: ProjectItem[] = [
  {
    id: "seed-1",
    slug: "frc-scouting-platform",
    title: {
      tr: "FRC Scouting Platform",
      en: "FRC Scouting Platform",
    },
    summary: {
      tr: "Takimin yarisma gunu veri takibini, pit notlarini ve mac hazirligini tek akista birlestiren dijital proje.",
      en: "A digital project that brings match prep, pit notes, and event-day data flow into one streamlined system.",
    },
    content: {
      tr: "Bu proje, takimin yarisma surecinde topladigi verileri daha hizli yorumlayabilmesi icin gelistirildi.\n\nMac scout'u, pit scout'u ve strateji ciktilari tek yapida bir araya getirilerek karar alma sureci hizlandirildi. Kullanim sirasinda sade arayuz, hizli erisim ve takim ici koordinasyon temel oncelik olarak ele alindi.",
      en: "This project was built to help the team interpret competition data more efficiently.\n\nMatch scouting, pit scouting, and strategy outputs were brought together in one structure to speed up decision-making. A clear interface, quick access, and strong team coordination were treated as primary design goals.",
    },
    coverImage: "/assets/images/gallery/galeri4.jpg",
    gallery: [
      "/assets/images/gallery/galeri4.jpg",
      "/assets/images/gallery/galeri5.jpg",
      "/assets/images/gallery/galeri6.jpg",
    ],
    publishedAt: "2026-04-12",
    tags: ["FRC", "Scouting", "Web"],
    featured: true,
    published: true,
  },
];

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

function sortProjects(items: ProjectItem[]) {
  return [...items].sort((a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

function normalizeFeaturedProjects(items: ProjectItem[]) {
  let featuredAssigned = false;

  return items.map((item) => {
    if (!item.featured) {
      return item;
    }

    if (!featuredAssigned) {
      featuredAssigned = true;
      return item;
    }

    return { ...item, featured: false };
  });
}

function normalizeProjects(items: ProjectItem[]) {
  return sortProjects(normalizeFeaturedProjects(items));
}

function loadAdminSession() {
  if (typeof window === "undefined") {
    return "";
  }

  return window.sessionStorage.getItem(ADMIN_SESSION_KEY) ?? "";
}

function setAdminSession(value: string) {
  if (typeof window === "undefined") {
    return;
  }

  if (value) {
    window.sessionStorage.setItem(ADMIN_SESSION_KEY, value);
    return;
  }

  window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

function normalizeProject(project: ProjectItem): ProjectItem {
  return {
    ...project,
    gallery: project.gallery ?? [],
    galleryImagePaths: project.galleryImagePaths ?? [],
    tags: project.tags ?? [],
  };
}

function normalizeLocalizedText(value: Json): LocalizedProjectText {
  if (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    typeof value.tr === "string" &&
    typeof value.en === "string"
  ) {
    return {
      tr: value.tr,
      en: value.en,
    };
  }

  return { tr: "", en: "" };
}

function mapRowToProject(row: ProjectRow): ProjectItem {
  return normalizeProject({
    id: row.id,
    slug: row.slug,
    title: normalizeLocalizedText(row.title),
    summary: normalizeLocalizedText(row.summary),
    content: normalizeLocalizedText(row.content),
    coverImage: row.cover_image,
    coverImagePath: row.cover_image_path ?? undefined,
    gallery: row.gallery ?? [],
    galleryImagePaths: row.gallery_image_paths ?? [],
    publishedAt: row.published_at,
    tags: row.tags ?? [],
    featured: row.featured,
    published: row.published,
  });
}

async function fetchProjects() {
  if (!supabase || !isSupabaseConfigured) {
    return seedProjects;
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("published_at", { ascending: false });

  if (error) {
    throw error;
  }

  return normalizeProjects((data ?? []).map(mapRowToProject));
}

async function fetchSiteContent(): Promise<SiteContent> {
  if (!supabase || !isSupabaseConfigured) {
    return emptySiteContent;
  }

  const { data, error } = await supabase
    .from("site_content")
    .select("content")
    .eq("id", SITE_CONTENT_ID)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data ? parseSiteContent(data.content) : emptySiteContent;
}

async function invokeAdminJson<TResponse>(
  adminSession: string,
  body: Record<string, unknown>,
) {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const { data, error } = await supabase.functions.invoke<TResponse>(
    PROJECTS_FUNCTION,
    {
      body,
      headers: adminSession ? { "x-admin-session": adminSession } : undefined,
    },
  );

  if (error) {
    throw error;
  }

  return data;
}

async function invokeAdminUpload(adminSession: string, files: File[]) {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error("Supabase Storage is not configured yet.");
  }

  const formData = new FormData();
  formData.append("action", "upload");

  files.forEach((file) => {
    formData.append("files", file);
  });

  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/${PROJECTS_FUNCTION}`,
    {
      method: "POST",
      headers: {
        "x-admin-session": adminSession,
        apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      },
      body: formData,
    },
  );

  const payload = (await response.json()) as {
    assets?: UploadedAsset[];
    error?: string;
  };

  if (!response.ok || !payload.assets) {
    throw new Error(payload.error ?? "Upload failed.");
  }

  return payload.assets;
}

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<ProjectItem[]>(seedProjects);
  const [siteContent, setSiteContent] = useState<SiteContent>(emptySiteContent);
  const [siteContentLoaded, setSiteContentLoaded] = useState(false);
  const [siteContentError, setSiteContentError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [adminSession, setAdminSessionState] = useState("");

  useEffect(() => {
    const session = loadAdminSession();
    setAdminSessionState(session);
    setIsAdminAuthenticated(Boolean(session));

    const load = async () => {
      try {
        const nextProjects = await fetchProjects();
        setProjects(nextProjects);
        setError("");
      } catch {
        setProjects(seedProjects);
        setError(
          isSupabaseConfigured
            ? "Supabase project data could not be loaded. Check your Supabase table, policies, and env keys."
            : "Supabase is not configured yet. Projects are using the built-in sample content.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    const loadSiteContent = async () => {
      try {
        setSiteContent(await fetchSiteContent());
        setSiteContentError("");
      } catch {
        setSiteContentError(
          "Site content could not be loaded. Check the site_content table and its public read policy.",
        );
      } finally {
        setSiteContentLoaded(true);
      }
    };

    void load();
    void loadSiteContent();
  }, []);

  const login = async ({ username, password }: AdminCredentials) => {
    if (!supabase || !isSupabaseConfigured) {
      return false;
    }

    try {
      const response = await invokeAdminJson<{ token?: string }>("", {
        action: "login",
        username,
        password,
      });

      if (!response?.token) {
        return false;
      }

      setAdminSessionState(response.token);
      setAdminSession(response.token);
      setIsAdminAuthenticated(true);
      setIsLoginOpen(false);
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setAdminSessionState("");
    setAdminSession("");
    setIsAdminAuthenticated(false);
  };

  const uploadImages = async (files: File[]) => {
    if (!adminSession) {
      throw new Error("Admin session is missing.");
    }

    return invokeAdminUpload(adminSession, files);
  };

  const saveSiteContent = async (
    locale: Locale,
    section: ManagedContentSection,
    value: ManagedContentValue,
  ) => {
    if (!isManagedContentValue(locale, section, value)) {
      throw new Error(`Invalid ${section} content for ${locale}.`);
    }

    const nextContent: SiteContent = {
      ...siteContent,
      [locale]: {
        ...siteContent[locale],
        [section]: value,
      },
    };

    await invokeAdminJson(adminSession, {
      action: "update-site-content",
      content: nextContent,
    });

    setSiteContent(nextContent);
    setSiteContentError("");
  };

  const addProject = async (project: Omit<ProjectItem, "id">) => {
    if (!supabase || !isSupabaseConfigured) {
      const normalizedProject = normalizeProject(project as ProjectItem);
      setProjects((current) =>
        normalizeProjects([
          {
            ...normalizedProject,
            id: crypto.randomUUID(),
          },
          ...current.map((item) =>
            normalizedProject.featured ? { ...item, featured: false } : item,
          ),
        ]),
      );
      return;
    }

    const response = await invokeAdminJson<{ project?: ProjectRow }>(adminSession, {
      action: "create-project",
      project,
    });

    if (!response?.project) {
      throw new Error("Project could not be created.");
    }

    setProjects((current) =>
      normalizeProjects([mapRowToProject(response.project as ProjectRow), ...current]),
    );
  };

  const updateProject = async (
    projectId: string,
    project: Omit<ProjectItem, "id">,
  ) => {
    const previousProject = projects.find((item) => item.id === projectId);

    if (!supabase || !isSupabaseConfigured) {
      const normalizedProject = normalizeProject(project as ProjectItem);
      setProjects((current) =>
        normalizeProjects(
          current.map((item) =>
            item.id === projectId
              ? { ...normalizedProject, id: projectId }
              : normalizedProject.featured
                ? { ...item, featured: false }
                : item,
          ),
        ),
      );
      return;
    }

    const removedPaths = previousProject
      ? [
          previousProject.coverImagePath &&
          previousProject.coverImagePath !== project.coverImagePath
            ? previousProject.coverImagePath
            : "",
          ...(previousProject.galleryImagePaths ?? []).filter(
            (path) => !(project.galleryImagePaths ?? []).includes(path),
          ),
        ].filter(Boolean)
      : [];

    const response = await invokeAdminJson<{ project?: ProjectRow }>(adminSession, {
      action: "update-project",
      projectId,
      project,
      removedPaths,
    });

    if (!response?.project) {
      throw new Error("Project could not be updated.");
    }

    setProjects((current) =>
      normalizeProjects(
        current.map((item) =>
          item.id === projectId ? mapRowToProject(response.project as ProjectRow) : item,
        ),
      ),
    );
  };

  const deleteProject = async (project: ProjectItem) => {
    if (!supabase || !isSupabaseConfigured) {
      setProjects((current) => current.filter((item) => item.id !== project.id));
      return;
    }

    await invokeAdminJson(adminSession, {
      action: "delete-project",
      projectId: project.id,
      assetPaths: [
        project.coverImagePath ?? "",
        ...(project.galleryImagePaths ?? []),
      ].filter(Boolean),
    });

    setProjects((current) => current.filter((item) => item.id !== project.id));
  };

  const getProjectBySlug = (slug: string) =>
    projects.find((project) => project.slug === slug);

  const value = useMemo(
    () => ({
      projects,
      siteContent,
      siteContentLoaded,
      siteContentError,
      isLoading,
      error,
      supabaseConfigured: isSupabaseConfigured,
      isAdminAuthenticated,
      isLoginOpen,
      openLogin: () => setIsLoginOpen(true),
      closeLogin: () => setIsLoginOpen(false),
      login,
      logout,
      addProject,
      updateProject,
      deleteProject,
      uploadImages,
      saveSiteContent,
      getProjectBySlug,
    }),
    [
      projects,
      siteContent,
      siteContentLoaded,
      siteContentError,
      isLoading,
      error,
      isAdminAuthenticated,
      isLoginOpen,
      adminSession,
    ],
  );

  return (
    <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectsContext);

  if (!context) {
    throw new Error("useProjects must be used within a ProjectsProvider.");
  }

  return context;
}

export function getLocalizedProjectText(
  locale: Locale,
  text: LocalizedProjectText,
) {
  return text[locale] || text.en || text.tr;
}
