export type ProjectCategory = "SaaS" | "Web App" | "Product Design" | "Creative Tech";
export type ProjectFilterKey = "All" | "SaaS" | "Web App" | "Product" | "3D Engine";
export type ProjectStatus = "Production" | "MVP" | "Prototype" | "5 Films";
export type ProjectLogoKind = "usahalens" | "acara" | "kantin" | "none";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  filterKey: Exclude<ProjectFilterKey, "All">;
  status: ProjectStatus;
  logoKind: ProjectLogoKind;
  shortDescription: string;
  subtitle: string;
  role: string;
  stackSummary: string;
  verificationSummary: string;
  tags: string[];
  visualKind: "image" | "comic";
  coverImage: string;
  coverAlt: string;
  heroCaption: string;
  problemTitle: string;
  problemPoints: string[];
  solutionTitle: string;
  solutionPoints: string[];
  architectureTitle: string;
  architectureSubtitle: string;
  architectureDescription: string;
  modules: string[];
  metrics: ProjectMetric[];
  gallery: ProjectGalleryItem[];
  nextSlug: string;
  links?: {
    demo?: string;
    repo?: string;
    figma?: string;
  };
}
