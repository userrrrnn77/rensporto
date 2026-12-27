import type { Locale, Widen } from "@/i18n/locale";

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

const FOOTER_COLUMNS_ID: FooterColumn[] = [
  {
    title: "RensDev",
    links: [
      { label: "Layanan", href: "/#layanan" },
      { label: "Proyek", href: "/projects" },
      { label: "Tentang", href: "/about" },
      { label: "Kontak", href: "/contact" },
    ],
  },
  {
    title: "Terhubung",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/userrrrnn77",
        external: true,
      },
      {
        label: "Instagram",
        href: "https://instagram.com/userrrrnn77",
        external: true,
      },
      {
        label: "TikTok",
        href: "https://tiktok.com/@userrrrnn77",
        external: true,
      },
    ],
  },
  {
    title: "Lokasi",
    links: [
      {
        label: "Semarang, Indonesia",
        href: "https://maps.app.goo.gl/R7bJsTRRDBAsVo978",
        external: true,
      },
    ],
  },
];

const FOOTER_COLUMNS_EN = [
  {
    title: "RensDev",
    links: [
      { label: "Services", href: "/#layanan" },
      { label: "Projects", href: "/projects" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/userrrrnn77",
        external: true,
      },
      {
        label: "Instagram",
        href: "https://instagram.com/userrrrnn77",
        external: true,
      },
      {
        label: "TikTok",
        href: "https://tiktok.com/@userrrrnn77",
        external: true,
      },
    ],
  },
  {
    title: "Location",
    links: [
      {
        label: "Semarang, Indonesia",
        href: "https://maps.app.goo.gl/R7bJsTRRDBAsVo978",
        external: true,
      },
    ],
  },
] satisfies FooterColumn[];

export const FOOTER_COLUMNS_BY_LOCALE: Record<Locale, FooterColumn[]> = {
  id: FOOTER_COLUMNS_ID,
  en: FOOTER_COLUMNS_EN,
};

const FOOTER_NOTE_ID =
  "RensDev — website dan sistem untuk operasional yang lebih rapi.";

const FOOTER_NOTE_EN =
  "RensDev — websites and systems for smoother operations." satisfies Widen<
    typeof FOOTER_NOTE_ID
  >;

export const FOOTER_NOTE_BY_LOCALE: Record<Locale, string> = {
  id: FOOTER_NOTE_ID,
  en: FOOTER_NOTE_EN,
};
