export type Language = 'en' | 'id';

export type Theme = 'dark' | 'light';

export type Visibility = 'public' | 'hidden';

export type ProjectStatus =
  | 'Candidate'
  | 'Reviewing'
  | 'Approved'
  | 'Featured'
  | 'Archived';

export type LocalizedString = Record<Language, string>;

export interface SkillItem {
  name: LocalizedString;
}

export interface SkillCategory {
  id: string;
  number: string;
  title: LocalizedString;
  items: SkillItem[];
}

export interface MarqueeItem {
  label: string;
  icon: string;
  categoryId: string;
}

export interface Project {
  id: string;
  title: string;
  year: string;
  context: LocalizedString;
  role: LocalizedString;
  shortDescription: LocalizedString;
  category: string;
  secondaryCategories?: string[];
  technologies: string[];
  originalTechnologies?: string[];
  demoTechnologies?: string[];
  stackNote?: LocalizedString;
  thumbnail?: string;
  overview?: LocalizedString;
  mainFeatures?: Record<Language, string[]>;
  personalContribution?: LocalizedString;
  limitations?: Record<Language, string[]>;
  repositoryUrl?: string;
  liveUrl?: string;
  staticDemo?: boolean;
  status: ProjectStatus;
  featured: boolean;
  visibility: Visibility;
}

export interface Experience {
  id: string;
  number: string;
  role: LocalizedString;
  organization: string;
  period: LocalizedString;
  highlights: Record<Language, string[]>;
}

export interface Education {
  id: string;
  index: string;
  institution: string;
  program: LocalizedString;
  period: LocalizedString;
}

export type CertificationGroup =
  | 'completedCertifications'
  | 'completedLearningPrograms'
  | 'currentlyLearning'
  | 'upcomingExaminations';

export type CertificationDisplayGroup =
  | 'professionalCertification'
  | 'aiSoftwareTraining'
  | 'cloudAiLearning'
  | 'linuxFundamentals'
  | 'academicRecognition';

export interface Certification {
  id: string;
  name: LocalizedString;
  issuer: string;
  group: CertificationGroup;
  displayGroup: CertificationDisplayGroup;
  completionDate?: LocalizedString;
  expirationDate?: LocalizedString;
  type?: LocalizedString;
  description?: LocalizedString;
  skills?: LocalizedString;
  credentialId?: LocalizedString;
  credentialUrl?: string;
  linkedinUrl?: string;
  previewImage: string;
  additionalPreviewImages?: string[];
  originalDocument: string;
  visibility: Visibility;
}

export interface Profile {
  name: string;
  shortName: string;
  fallbackInitials: string;
  educationCaption: LocalizedString;
  positioning: LocalizedString;
  headlineParts: Record<
    Language,
    { before: string; emphasis: string; after: string }
  >;
  heroDescription: LocalizedString;
  aboutParagraphs: Record<Language, string[]>;
  interests: Array<{
    en: string;
    id: string;
    skillCategoryId: string;
  }>;
  photo: {
    src: string;
    alt: LocalizedString;
  };
  internshipStatus: {
    enabled: boolean;
    label: LocalizedString;
  };
  contact: {
    email: string;
    github: string;
    githubHandle: string;
    linkedin: string;
    linkedinHandle: string;
    instagram: {
      url: string;
      handle: string;
      enabled: boolean;
    };
  };
}

export interface CurationStep {
  num: string;
  label: string;
  note: string;
  detail: string;
}

export interface TranslationSection {
  eyebrow: string;
  titleBefore: string;
  titleEmphasis: string;
  titleAfter: string;
  subtitle: string;
}

export interface Translations {
  seo: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    journey: string;
    certifications: string;
    contact: string;
    talkCta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    primaryLabel: string;
    switchToLight: string;
    switchToDark: string;
  };
  hero: {
    exploreProjects: string;
    getInTouch: string;
  };
  about: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
    focusTitle: string;
  };
  skills: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
  };
  projects: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
    featuredTitle: string;
    archiveTitle: string;
    archiveDescription: string;
    showArchive: string;
    hideArchive: string;
    allCategories: string;
    searchLabel: string;
    searchPlaceholder: string;
    viewDetails: string;
    repository: string;
    liveDemo: string;
    staticPreview: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyCta: string;
    emptyMetaLabel: string;
    emptySteps: CurationStep[];
    noFilterMatch: string;
    modalSections: {
      year: string;
      context: string;
      role: string;
      overview: string;
      mainFeatures: string;
      problem: string;
      objectives: string;
      technicalApproach: string;
      technologies: string;
      originalStack: string;
      demoStack: string;
      personalContribution: string;
      aiAssistance: string;
      results: string;
      limitations: string;
      lessonsLearned: string;
      links: string;
    };
  };
  experience: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
    milestonesTitle: string;
    educationTitle: string;
  };
  certifications: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    subtitle: string;
    groups: Record<CertificationGroup, string>;
    displayGroups: Record<CertificationDisplayGroup, string>;
    viewCredential: string;
    viewOnLinkedIn: string;
    viewDetails: string;
    viewOriginal: string;
    credentialId: string;
    skillsTopics: string;
    showAllCertifications: string;
    hideCertifications: string;
    archiveTitle: string;
    archiveDescription: string;
    allCategories: string;
    searchLabel: string;
    searchPlaceholder: string;
    noFilterMatch: string;
  };
  contact: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    titleAfter: string;
    description: string;
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    instagramLabel: string;
    copyEmail: string;
    copiedFeedback: string;
    copyFailedFeedback: string;
    copiedButton: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
  common: {
    close: string;
    skipToContent: string;
    inspectPortrait: string;
    portraitModalEyebrow: string;
    themeLightToast: string;
    themeDarkToast: string;
    langToast: string;
    skillFocusToast: string;
    expFocusHint: string;
    interestHint: string;
  };
}