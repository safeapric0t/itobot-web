export interface CommonMessages {
  siteName: string;
  teamTag: string;
  languageSwitcherLabel: string;
  languages: {
    en: string;
    tr: string;
  };
}

export interface NavbarMessages {
  links: {
    home: string;
    about: string;
    gallery: string;
    projects: string;
    sponsors: string;
    contact: string;
  };
  join: string;
  mobileTagline: string;
  brandLogoAlt: string;
}

export interface HeroMessages {
  badge: string;
  title: {
    lineOne: string;
    lineTwo: string;
  };
  description: string;
  learnMore: string;
  watchVideo: string;
  heroImageAlt: string;
}

export interface SponsorItem {
  name: string;
  logo: string;
}

export interface SponsorsMessages {
  title: string;
  description: string;
  items: SponsorItem[];
}

export interface CompetitionMenuItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CompetitionMenuMessages {
  label: string;
  title: string;
  description: string;
  items: CompetitionMenuItem[];
}

export interface StatItem {
  label: string;
  value: string;
}

export interface AboutSectionMessages {
  title: string;
  highlight: string;
  paragraphs: string[];
  imageAlt: string;
  stats?: StatItem[];
}

export interface AboutMessages {
  team: AboutSectionMessages;
  frc: AboutSectionMessages;
  ftc: AboutSectionMessages;
}

export interface TasarGelistirTimelineItem {
  title: string;
  summary: string;
  achievements: string[];
}

export interface TasarGelistirGalleryImage {
  src: string;
  alt: string;
}

export interface TasarGelistirMessages {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  processTitle: string;
  processHighlight: string;
  processDescription: string;
  processSteps: {
    title: string;
    description: string;
  }[];
  galleryTitle: string;
  galleryHighlight: string;
  galleryDescription: string;
  galleryImages: TasarGelistirGalleryImage[];
  timelineTitle: string;
  timelineHighlight: string;
  timelineDescription: string;
  timeline: TasarGelistirTimelineItem[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  linkedin?: string;
  email?: string;
}

export interface TeamCategory {
  title: string;
  members: TeamMember[];
}

export interface TeamMessages {
  title: string;
  highlight: string;
  description: string;
  socialLabels: {
    linkedin: string;
    email: string;
  };
  categories: TeamCategory[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  category: string;
  size: string;
}

export interface GalleryCategory {
  id: string;
  label: string;
  description: string;
}

export interface GalleryMessages {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  featuredLabel: string;
  featuredTitle: string;
  featuredDescription: string;
  closePreview: string;
  previousImage: string;
  nextImage: string;
  categories: GalleryCategory[];
  images: GalleryImage[];
}

export interface ProjectsMessages {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  loading: string;
  featuredLabel: string;
  readMore: string;
  backToProjects: string;
  latestLabel: string;
  detailContentTitle: string;
  galleryLabel: string;
  galleryDescription: string;
  totalImagesLabel: string;
  currentImageLabel: string;
  emptyTitle: string;
  emptyDescription: string;
}

export interface AdminFormMessages {
  slug: string;
  publishedAt: string;
  titleTr: string;
  titleEn: string;
  summaryTr: string;
  summaryEn: string;
  contentTr: string;
  contentEn: string;
  coverImage: string;
  gallery: string;
  tags: string;
  featured: string;
  published: string;
}

export interface AdminMessages {
  loginTitle: string;
  loginDescription: string;
  usernameLabel: string;
  passwordLabel: string;
  loginAction: string;
  cancelAction: string;
  loginError: string;
  restrictedTitle: string;
  restrictedDescription: string;
  openLoginAction: string;
  panelBadge: string;
  panelTitle: string;
  panelDescription: string;
  dashboardContent: string;
  dashboardProjects: string;
  statProjects: string;
  statTeamMembers: string;
  statGalleryImages: string;
  contentEditorTitle: string;
  contentEditorDescription: string;
  contentSectionTeam: string;
  contentSectionAbout: string;
  contentSectionDesign: string;
  contentSectionGallery: string;
  contentSectionCompetitionMenu: string;
  contentLanguageLabel: string;
  contentEditorHelp: string;
  contentRawEditor: string;
  contentAddItem: string;
  contentRemoveItem: string;
  contentSave: string;
  contentReset: string;
  contentSaved: string;
  contentSaveError: string;
  contentInvalidJson: string;
  contentInvalidShape: string;
  contentLoadError: string;
  contentMigrationHint: string;
  contentUploadTitle: string;
  contentUploadDescription: string;
  contentImageUrls: string;
  contentUploadError: string;
  newProjectAction: string;
  logoutAction: string;
  createProjectTitle: string;
  editProjectTitle: string;
  saveAction: string;
  updateAction: string;
  resetAction: string;
  projectListTitle: string;
  emptyProjects: string;
  editAction: string;
  deleteAction: string;
  validationError: string;
  slugError: string;
  uploadError: string;
  persistenceError: string;
  supabaseWarning: string;
  coverDropTitle: string;
  coverDropDescription: string;
  galleryDropTitle: string;
  galleryDropDescription: string;
  statusDraft: string;
  statusPublished: string;
  statusFeatured: string;
  form: AdminFormMessages;
}

export interface ContactDetail {
  title: string;
  value: string;
}

export interface ContactFormMessages {
  firstNameLabel: string;
  firstNamePlaceholder: string;
  lastNameLabel: string;
  lastNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  subjectLabel: string;
  subjectPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submit: string;
}

export interface ContactMessages {
  title: string;
  highlight: string;
  description: string;
  details: ContactDetail[];
  mapTitle: string;
  mapDescription: string;
  mapLinkLabel: string;
  form: ContactFormMessages;
}

export interface JoinPageMessages {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  iframeTitle: string;
}

export interface FooterMessages {
  description: string;
  quickLinksTitle: string;
  contactTitle: string;
  location: string;
  copyright: string;
  privacy: string;
  terms: string;
  brandLogoAlt: string;
}

export interface TranslationSchema {
  common: CommonMessages;
  navbar: NavbarMessages;
  competitionMenu: CompetitionMenuMessages;
  hero: HeroMessages;
  sponsors: SponsorsMessages;
  about: AboutMessages;
  tasarGelistir: TasarGelistirMessages;
  team: TeamMessages;
  gallery: GalleryMessages;
  projects: ProjectsMessages;
  admin: AdminMessages;
  contact: ContactMessages;
  joinPage: JoinPageMessages;
  footer: FooterMessages;
}

type Join<K, P> = K extends string
  ? P extends string
    ? `${K}.${P}`
    : never
  : never;

export type TranslationVariables = Record<string, string | number>;

export type StringLeafPaths<T> = T extends string
  ? never
  : T extends readonly unknown[]
    ? never
  : {
      [K in keyof T & string]: T[K] extends string
        ? K
        : T[K] extends readonly unknown[]
          ? never
          : T[K] extends object
            ? Join<K, StringLeafPaths<T[K]>>
            : never;
    }[keyof T & string];

export type TranslationKey = StringLeafPaths<TranslationSchema>;
