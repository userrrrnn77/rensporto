import type { Locale, Widen } from "@/i18n/locale";

// Nomor WhatsApp RensDev. Format internasional tanpa "+" dan tanpa spasi.
export const WHATSAPP_NUMBER = "6281460353320";

export function whatsappUrl(
  message = "Halo RensDev, saya ingin konsultasi tentang kebutuhan website/sistem untuk usaha saya.",
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const SITE_CONFIG_ID = {
  name: "RensDev",
  initials: "RensDev",
  role: "Jasa Pembuatan Website & Sistem",
  tagline:
    "Website, dashboard, dan sistem operasional untuk UMKM dan usaha multi-cabang.",
  description:
    "RensDev membantu UMKM dan usaha multi-cabang merapikan operasional manual menjadi website, dashboard, dan sistem yang mudah dipakai.",
  location: "Semarang, Indonesia",
  email: "developer@rensdev.my.id",
  resumeUrl: "",
  domain: "https://rensdev.my.id",
} as const;

export type SiteConfig = Widen<typeof SITE_CONFIG_ID>;

const SITE_CONFIG_EN = {
  name: "RensDev",
  initials: "RensDev",
  role: "Website & Systems Development",
  tagline:
    "Websites, dashboards, and operational systems for small businesses and multi-branch operations.",
  description:
    "RensDev helps small businesses and multi-branch operations replace manual processes with websites, dashboards, and systems that are easy to use.",
  location: "Semarang, Indonesia",
  email: "developer@rensdev.my.id",
  resumeUrl: "",
  domain: "https://rensdev.my.id",
} satisfies SiteConfig;

export const SITE_CONFIG_BY_LOCALE: Record<Locale, SiteConfig> = {
  id: SITE_CONFIG_ID,
  en: SITE_CONFIG_EN,
};
