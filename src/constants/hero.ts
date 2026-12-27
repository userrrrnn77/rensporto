import type { Locale, Widen } from "@/i18n/locale";

export type HeroHighlight = {
  label: string;
  value: string;
};

const HERO_CONTENT_ID = {
  eyebrow: "RensDev — jasa pembuatan website & sistem",
  heading: "Operasional usaha masih manual? Kami rapikan jadi sistem.",
  subheading:
    "RensDev membuat website dengan dashboard CMS dan sistem operasional untuk UMKM serta usaha multi-cabang — supaya data, absensi, dan rekap tidak lagi tersebar di chat dan spreadsheet.",
  primaryCta: {
    label: "Konsultasi via WhatsApp",
  },
  secondaryCta: {
    label: "Lihat hasil kerja",
    href: "/projects",
  },
} as const;

export type HeroContent = Widen<typeof HERO_CONTENT_ID>;

const HERO_CONTENT_EN = {
  eyebrow: "RensDev — website & systems development",
  heading: "Still running your business manually? We turn it into a system.",
  subheading:
    "RensDev builds websites with a CMS dashboard and operational systems for small businesses and multi-branch operations — so your data, attendance, and reports no longer live scattered across chats and spreadsheets.",
  primaryCta: {
    label: "Chat on WhatsApp",
  },
  secondaryCta: {
    label: "See our work",
    href: "/projects",
  },
} satisfies HeroContent;

export const HERO_CONTENT_BY_LOCALE: Record<Locale, HeroContent> = {
  id: HERO_CONTENT_ID,
  en: HERO_CONTENT_EN,
};

const HERO_HIGHLIGHTS_ID = [
  { label: "Sistem multi-cabang", value: "Berjalan sejak 2026" },
  { label: "Website + CMS", value: "Dashboard admin" },
  { label: "Produk sendiri", value: "Live, bisa dicoba" },
] as const;

const HERO_HIGHLIGHTS_EN = [
  { label: "Multi-branch system", value: "Running since 2026" },
  { label: "Website + CMS", value: "Admin dashboard" },
  { label: "Our own products", value: "Live, try it" },
] satisfies Widen<typeof HERO_HIGHLIGHTS_ID>;

export const HERO_HIGHLIGHTS_BY_LOCALE: Record<
  Locale,
  readonly HeroHighlight[]
> = {
  id: HERO_HIGHLIGHTS_ID,
  en: HERO_HIGHLIGHTS_EN,
};
