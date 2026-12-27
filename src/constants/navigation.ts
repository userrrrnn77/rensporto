export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Layanan", href: "/#layanan" },
  { label: "Proyek", href: "/projects" },
  { label: "Tentang", href: "/about" },
  { label: "Kontak", href: "/contact" },
];
