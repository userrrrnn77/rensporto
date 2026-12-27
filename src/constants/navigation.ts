import type { Locale, Widen } from "@/i18n/locale";

export type NavLink = {
  label: string;
  href: string;
};

const NAV_LINKS_ID = [
  { label: "Layanan", href: "/#layanan" },
  { label: "Proyek", href: "/projects" },
  { label: "Tentang", href: "/about" },
  { label: "Kontak", href: "/contact" },
] as const;

const NAV_LINKS_EN = [
  { label: "Services", href: "/#layanan" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] satisfies Widen<typeof NAV_LINKS_ID>;

export const NAV_LINKS_BY_LOCALE: Record<Locale, readonly NavLink[]> = {
  id: NAV_LINKS_ID,
  en: NAV_LINKS_EN,
};
