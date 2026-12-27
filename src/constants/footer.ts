export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export const FOOTER_COLUMNS: FooterColumn[] = [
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

export const FOOTER_NOTE =
  "RensDev — website dan sistem untuk operasional yang lebih rapi.";
