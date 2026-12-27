// src/lib/api/projects.ts

import type { Locale } from "@/i18n/locale";

export type ProjectCategory = "web" | "mobile";

export type ProjectEngagement =
  | "client"
  | "academic"
  | "family"
  | "prototype"
  | "own-product";

export type TechStackItem = {
  name: string;
  icon: string;
};

export type Project = {
  id: string;
  slug: string;
  category: ProjectCategory;
  private: boolean;
  pins: boolean;
  engagement?: ProjectEngagement;
  status?: string;
  problem?: string;
  order?: number;
  card: {
    title: string;
    coverCard: string;
    shortDesc: string;
    shortDescEn?: string;
  };
  details: {
    title: string;
    titleEn?: string;
    images: string[];
    description: string;
    descriptionEn?: string;
    demo: { icon: string; href: string | null } | null;
    repo: { icon: string; href: string | null } | null;
    techStack: TechStackItem[];
  };
  createdAt: string;
};

/**
 * Pick the English variant when the locale is English and the field is
 * present and non-empty; otherwise fall back to the Indonesian original.
 */
function localized(
  locale: Locale,
  indonesian: string,
  english: string | undefined,
): string {
  if (locale === "en" && english && english.trim() !== "") return english;
  return indonesian;
}

export function projectCardTitle(project: Project, locale: Locale): string {
  return localized(locale, project.card.title, project.details.titleEn);
}

export function projectShortDesc(project: Project, locale: Locale): string {
  return localized(locale, project.card.shortDesc, project.card.shortDescEn);
}

export function projectDetailTitle(project: Project, locale: Locale): string {
  return localized(locale, project.details.title, project.details.titleEn);
}

export function projectDescription(project: Project, locale: Locale): string {
  return localized(
    locale,
    project.details.description,
    project.details.descriptionEn,
  );
}

const BASE_URL = import.meta.env.VITE_URL_CORE;

async function req<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(
      (body as { message?: string }).message ?? `HTTP ${res.status}`,
    );
  }
  return res.json() as Promise<T>;
}

export const projectsApi = {
  list: (): Promise<Project[]> => req<Project[]>("/projects"),
  getBySlug: (slug: string): Promise<Project> =>
    req<Project>(`/projects/${slug}`),
};
