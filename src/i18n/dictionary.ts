// src/i18n/dictionary.ts
// UI strings that live outside the content constants (page headings, form
// labels, aria labels, meta copy, engagement badges). Content constants
// (hero, services, about, ...) are localized in their own files under
// src/constants/. The Indonesian object defines the shape; English must
// satisfy the widened type, so a missing key is a compile error.

import type { Locale, Widen } from "./locale";

const id = {
  common: {
    whatsappConsult: "Konsultasi via WhatsApp",
    whatsappMessage:
      "Halo RensDev, saya ingin konsultasi tentang kebutuhan website/sistem untuk usaha saya.",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    switchToLight: "Ganti ke tema terang",
    switchToDark: "Ganti ke tema gelap",
    viewRepo: "Lihat repo",
    languageLabel: "Bahasa",
  },
  meta: {
    defaultDescription:
      "RensDev membuat website dengan dashboard CMS dan sistem operasional untuk UMKM serta usaha multi-cabang.",
    homeTitle: "RensDev — Jasa Pembuatan Website & Sistem",
    homeDescription:
      "RensDev membuat website dengan dashboard CMS dan sistem operasional untuk UMKM serta usaha multi-cabang.",
    aboutTitle: "Tentang",
    aboutDescription:
      "Kenalan dengan Rendy, founder RensDev — jasa pembuatan website dan sistem operasional untuk UMKM dan usaha multi-cabang.",
    contactTitle: "Kontak",
    contactDescription:
      "Hubungi RensDev untuk konsultasi website, dashboard CMS, atau sistem operasional usaha Anda.",
    projectsTitle: "Proyek",
    projectsDescription:
      "Kumpulan proyek yang pernah dikerjakan Rendy — dari web app, API, sampai aplikasi mobile React Native.",
    notFoundTitle: "404 — Halaman tidak ditemukan",
    notFoundDescription:
      "Halaman yang Anda cari tidak ditemukan. Kembali ke beranda atau jelajahi halaman lain.",
  },
  home: {
    servicesHeading: "Layanan",
    servicesIntro:
      "Mulai dari website usaha sampai sistem yang menggantikan rekap manual — dipilih sesuai masalah yang sedang Anda hadapi.",
    processHeading: "Cara kerja",
    processIntro:
      "Jelas sejak awal, terlihat di setiap tahap, dan mudah dilanjutkan sendiri setelah serah terima.",
  },
  pinned: {
    heading: "Hasil kerja & produk",
    intro:
      "Website, sistem, dan produk yang sudah berjalan — silakan dilihat lebih dekat.",
    viewAll: "Lihat semua proyek",
    loadError: "Proyek gagal dimuat. Silakan coba lagi nanti.",
  },
  about: {
    journeyHeading: "Perjalanan sampai di sini",
    principlesHeading: "Prinsip kerja",
  },
  contact: {
    eyebrow: "Kontak",
    heading: "Ceritakan kebutuhan Anda.",
    intro:
      "Cara tercepat adalah lewat WhatsApp. Kalau lebih nyaman lewat form, isi di bawah ini dan pesan Anda akan masuk ke email kami.",
    namePlaceholder: "Nama Anda",
    emailPlaceholder: "Email Anda",
    messagePlaceholder:
      "Ceritakan kebutuhan atau masalah operasional Anda",
    send: "Kirim pesan",
    sending: "Mengirim...",
    successHeading: "Pesan terkirim!",
    successBody:
      "Terima kasih sudah menghubungi RensDev. Pesan Anda akan dibalas secepatnya.",
    sendAnother: "Kirim pesan lain",
    errorTitle: "Gagal mengirim pesan.",
    errorBody: "Coba lagi ya.",
    whatsappCardBody:
      "Jalur tercepat untuk konsultasi awal. Ceritakan kebutuhan Anda, kami bantu petakan langkah berikutnya.",
    whatsappCta: "Chat WhatsApp",
    emailCardBody:
      "Untuk kebutuhan yang ingin Anda tuliskan lebih panjang dan rapi.",
  },
  projects: {
    eyebrow: "Proyek",
    heading: "Proyek yang sudah dikerjakan.",
    filterAll: "Semua",
    viewGrid: "Grid",
    viewList: "Daftar",
    viewDetail: "Detail",
    viewProject: "Lihat proyek",
    liveDemo: "Demo langsung",
    repoAvailable: "Repo tersedia",
    loading: "memuat...",
    countSuffix: "proyek",
    loadError: "Proyek gagal dimuat. Silakan coba lagi nanti.",
    sectionWeb: "Web",
    sectionMobile: "Mobile",
  },
  detail: {
    eyebrow: "Proyek",
    back: "Kembali",
    backToProjects: "Kembali ke proyek",
    notFound: "Proyek tidak ditemukan.",
    aboutHeading: "Tentang proyek ini",
    techStack: "Tech stack",
    downloadApk: "Download APK",
    notAvailable: "Tidak tersedia",
    liveDemo: "Demo langsung",
    noDemo: "Tidak ada demo",
    repository: "Repository",
    demoUnavailableTitle: "Demo proyek ini tidak tersedia untuk publik.",
    demoUnavailableBody: "Proyek ini adalah alat internal.",
    screenAlt: "layar",
    screenshotAlt: "screenshot",
    thumbnailAlt: "Thumbnail",
  },
  related: {
    // "{category}" is replaced with the project category at render time.
    heading: "Proyek {category} lainnya",
  },
  notFound: {
    badge: "Error 404",
    heading: "Halaman tidak ditemukan",
    body: "Link-nya mungkin salah ketik, halamannya sudah dipindahkan, atau memang tidak pernah ada di sini.",
    homeCta: "Kembali ke beranda",
    projectsCta: "Lihat proyek",
    quickLinksLabel: "Link cepat",
    linkHome: "Beranda",
    linkProjects: "Proyek",
    linkAbout: "Tentang",
    linkContact: "Kontak",
  },
  engagement: {
    client: "Proyek klien",
    academic: "Proyek akademik",
    family: "Usaha keluarga",
    prototype: "Prototype",
    "own-product": "Produk sendiri",
  },
} as const;

export type Dictionary = Widen<typeof id>;

const en = {
  common: {
    whatsappConsult: "Chat on WhatsApp",
    whatsappMessage:
      "Hi RensDev, I'd like to talk about a website/system for my business.",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
    viewRepo: "View repo",
    languageLabel: "Language",
  },
  meta: {
    defaultDescription:
      "RensDev builds websites with a CMS dashboard and operational systems for small businesses and multi-branch operations.",
    homeTitle: "RensDev — Websites & Business Systems",
    homeDescription:
      "RensDev builds websites with a CMS dashboard and operational systems for small businesses and multi-branch operations.",
    aboutTitle: "About",
    aboutDescription:
      "Meet Rendy, the founder of RensDev — building websites and operational systems for small businesses and multi-branch operations.",
    contactTitle: "Contact",
    contactDescription:
      "Get in touch with RensDev to talk about a website, CMS dashboard, or operational system for your business.",
    projectsTitle: "Projects",
    projectsDescription:
      "Projects built by Rendy — from web apps and APIs to React Native mobile apps.",
    notFoundTitle: "404 — Page not found",
    notFoundDescription:
      "The page you're looking for couldn't be found. Head back home or explore another page.",
  },
  home: {
    servicesHeading: "Services",
    servicesIntro:
      "From a business website to a system that replaces manual reporting — chosen around the problem you're actually facing.",
    processHeading: "How we work",
    processIntro:
      "Clear from the start, visible at every stage, and easy to carry on yourself after handover.",
  },
  pinned: {
    heading: "Work & products",
    intro:
      "Websites, systems, and products that are already up and running — take a closer look.",
    viewAll: "View all projects",
    loadError: "Failed to load projects. Please try again later.",
  },
  about: {
    journeyHeading: "The journey so far",
    principlesHeading: "Working principles",
  },
  contact: {
    eyebrow: "Contact",
    heading: "Tell us what you need.",
    intro:
      "WhatsApp is the fastest way to reach us. If you prefer a form, fill this in and your message will land in our inbox.",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email",
    messagePlaceholder:
      "Tell us about your needs or the operational problem you're facing",
    send: "Send message",
    sending: "Sending...",
    successHeading: "Message sent!",
    successBody:
      "Thanks for reaching out to RensDev. We'll get back to you as soon as we can.",
    sendAnother: "Send another message",
    errorTitle: "Failed to send your message.",
    errorBody: "Please try again.",
    whatsappCardBody:
      "The fastest route for an initial consultation. Tell us what you need and we'll help map out the next step.",
    whatsappCta: "Chat on WhatsApp",
    emailCardBody:
      "For anything you'd rather write out in more detail.",
  },
  projects: {
    eyebrow: "Projects",
    heading: "Things I've built.",
    filterAll: "All",
    viewGrid: "Grid",
    viewList: "List",
    viewDetail: "Detail",
    viewProject: "View project",
    liveDemo: "Live demo",
    repoAvailable: "Repo available",
    loading: "loading...",
    countSuffix: "projects",
    loadError: "Failed to load projects. Please try again later.",
    sectionWeb: "Web",
    sectionMobile: "Mobile",
  },
  detail: {
    eyebrow: "Projects",
    back: "Back",
    backToProjects: "Back to projects",
    notFound: "Project not found.",
    aboutHeading: "About this project",
    techStack: "Tech stack",
    downloadApk: "Download APK",
    notAvailable: "Not available",
    liveDemo: "Live demo",
    noDemo: "No demo",
    repository: "Repository",
    demoUnavailableTitle: "Demo is not publicly available for this project.",
    demoUnavailableBody: "This is a private internal tool.",
    screenAlt: "screen",
    screenshotAlt: "screenshot",
    thumbnailAlt: "Thumbnail",
  },
  related: {
    heading: "More {category} projects",
  },
  notFound: {
    badge: "Error 404",
    heading: "Page not found",
    body: "The link might have a typo, the page might have been moved, or it simply never existed here.",
    homeCta: "Return to the homepage",
    projectsCta: "View projects",
    quickLinksLabel: "Quick links",
    linkHome: "Home",
    linkProjects: "Projects",
    linkAbout: "About",
    linkContact: "Contact",
  },
  engagement: {
    client: "Client project",
    academic: "Academic project",
    family: "Family business",
    prototype: "Prototype",
    "own-product": "Own product",
  },
} satisfies Dictionary;

export const DICTIONARY: Record<Locale, Dictionary> = { id, en };
