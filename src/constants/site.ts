// TODO: ganti dengan nomor WhatsApp RensDev yang sebenarnya sebelum deploy.
// Format internasional tanpa "+" dan tanpa spasi, contoh: "6281234567890".
export const WHATSAPP_NUMBER = "6289647300193";

export function whatsappUrl(
  message = "Halo RensDev, saya ingin konsultasi tentang kebutuhan website/sistem untuk usaha saya.",
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_CONFIG = {
  name: "RensDev",
  initials: "RensDev",
  role: "Jasa Pembuatan Website & Sistem",
  tagline:
    "Website, dashboard, dan sistem operasional untuk UMKM dan usaha multi-cabang.",
  description:
    "RensDev membantu UMKM dan usaha multi-cabang merapikan operasional manual menjadi website, dashboard, dan sistem yang mudah dipakai.",
  location: "Semarang, Indonesia",
  email: "rendyharvest@gmail.com",
  resumeUrl: "",
  domain: "https://rensdev.my.id",
} as const;
