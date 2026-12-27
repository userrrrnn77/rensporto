export type HeroHighlight = {
  label: string;
  value: string;
};

export const HERO_CONTENT = {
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

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  { label: "Sistem multi-cabang", value: "Berjalan sejak 2026" },
  { label: "Website + CMS", value: "Dashboard admin" },
  { label: "Produk sendiri", value: "Live & dipakai publik" },
];
