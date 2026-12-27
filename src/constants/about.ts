import type { Locale, Widen } from "@/i18n/locale";

export type SkillIcon =
  | "nodejs"
  | "express"
  | "mongodb"
  | "jwt"
  | "bun"
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "vite"
  | "reactNative"
  | "expo"
  | "vercel"
  | "git"
  | "docker"
  | "postman";

export type Skill = {
  name: string;
  icon: SkillIcon;
  href: string;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export type AboutStat = {
  label: string;
  value: string;
};

export type TimelineEntry = {
  year: string;
  title: string;
  description: string;
};

const ABOUT_CONTENT_ID = {
  eyebrow: "Tentang RensDev",
  heading: "Halo, saya Rendy — orang di balik RensDev.",
  bio: [
    "RensDev adalah praktik pengembangan perangkat lunak yang saya jalankan sendiri. Saya membangun website, dashboard, dan sistem operasional untuk UMKM dan usaha yang mulai kewalahan mengurus data secara manual.",
    "Saya belajar pemrograman secara otodidak dan sampai hari ini masih membangun serta merawat produk sendiri yang dipakai publik. Pengalaman itu yang saya bawa ke setiap proyek: sistem harus benar-benar dipakai, bukan sekadar selesai dibuat.",
    "Karena dikerjakan langsung oleh saya, Anda selalu berbicara dengan orang yang mengerjakan sistemnya — bukan diteruskan ke tim lain. Ruang lingkup dan biaya disepakati tertulis di awal, dan pengerjaan ditunjukkan bertahap lewat demo.",
  ],
} as const;

export type AboutContent = Widen<typeof ABOUT_CONTENT_ID>;

const ABOUT_CONTENT_EN = {
  eyebrow: "About RensDev",
  heading: "Hi, I'm Rendy — the person behind RensDev.",
  bio: [
    "RensDev is a software development practice I run myself. I build websites, dashboards, and operational systems for small businesses that are starting to drown in manually managed data.",
    "I'm a self-taught programmer, and to this day I still build and maintain my own products that the public uses. That's the experience I bring to every project: a system has to actually be used, not just finished.",
    "Because I do the work myself, you always talk to the person building your system — never handed off to another team. Scope and cost are agreed in writing up front, and the work is shown in stages through demos.",
  ],
} satisfies AboutContent;

export const ABOUT_CONTENT_BY_LOCALE: Record<Locale, AboutContent> = {
  id: ABOUT_CONTENT_ID,
  en: ABOUT_CONTENT_EN,
};

// Category titles and skill names are identical in both locales.
const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "nodejs", href: "https://nodejs.org" },
      { name: "Express", icon: "express", href: "https://expressjs.com" },
      {
        name: "MongoDB / Mongoose",
        icon: "mongodb",
        href: "https://www.mongodb.com",
      },
      { name: "JWT Auth", icon: "jwt", href: "https://jwt.io" },
      { name: "Bun", icon: "bun", href: "https://bun.sh" },
    ],
  },
  {
    title: "Web",
    skills: [
      { name: "React", icon: "react", href: "https://react.dev" },
      { name: "Next.js", icon: "nextjs", href: "https://nextjs.org" },
      {
        name: "TypeScript",
        icon: "typescript",
        href: "https://www.typescriptlang.org",
      },
      {
        name: "Tailwind CSS",
        icon: "tailwind",
        href: "https://tailwindcss.com",
      },
      { name: "Vite", icon: "vite", href: "https://vitejs.dev" },
    ],
  },
  {
    title: "Mobile",
    skills: [
      {
        name: "React Native",
        icon: "reactNative",
        href: "https://reactnative.dev",
      },
      { name: "Expo", icon: "expo", href: "https://expo.dev" },
    ],
  },
  {
    title: "Deploy & Tooling",
    skills: [
      { name: "Vercel", icon: "vercel", href: "https://vercel.com" },
      { name: "Git", icon: "git", href: "https://git-scm.com" },
      { name: "Docker", icon: "docker", href: "https://www.docker.com" },
    ],
  },
];

export const ABOUT_STATS: AboutStat[] = [
  { label: "Projects shipped", value: "0+" },
  { label: "Coding since", value: "2023" },
  { label: "Lines written", value: "0K+" },
];

export const SKILL_CATEGORIES_BY_LOCALE: Record<Locale, SkillCategory[]> = {
  id: SKILL_CATEGORIES,
  en: SKILL_CATEGORIES,
};

const ABOUT_TIMELINE_ID: TimelineEntry[] = [
  {
    year: "2023",
    title: "Mulai penasaran cara website dibuat",
    description:
      "Berawal dari rasa ingin tahu, saya belajar HTML, CSS, dan JavaScript secara otodidak dari materi terbuka di internet.",
  },
  {
    year: "2024",
    title: "Masuk ke React dan pengembangan web modern",
    description:
      "Saya memperdalam JavaScript dan React, lalu menyadari mengikuti tutorial saja tidak cukup — harus berani membangun dari nol.",
  },
  {
    year: "2025",
    title: "Membangun sistem utuh, dari API sampai antarmuka",
    description:
      "Saya mulai mengerjakan backend, database, dan aplikasi mobile, serta membangun produk sendiri sebagai tempat belajar yang sesungguhnya.",
  },
  {
    year: "Sekarang",
    title: "Menjalankan RensDev",
    description:
      "Fokus saya membantu usaha merapikan operasionalnya lewat website, dashboard, dan sistem custom — sambil terus mengembangkan produk sendiri.",
  },
];

const ABOUT_TIMELINE_EN = [
  {
    year: "2023",
    title: "Curious about how websites are made",
    description:
      "It started with curiosity: I taught myself HTML, CSS, and JavaScript from open materials on the internet.",
  },
  {
    year: "2024",
    title: "Moving into React and modern web development",
    description:
      "I went deeper into JavaScript and React, then realized following tutorials wasn't enough — I had to build things from scratch.",
  },
  {
    year: "2025",
    title: "Building complete systems, from API to interface",
    description:
      "I started working on backends, databases, and mobile apps, building my own products as the real place to learn.",
  },
  {
    year: "Now",
    title: "Running RensDev",
    description:
      "My focus is helping businesses tidy up their operations with websites, dashboards, and custom systems — while continuing to develop my own products.",
  },
] satisfies TimelineEntry[];

export const ABOUT_TIMELINE_BY_LOCALE: Record<Locale, TimelineEntry[]> = {
  id: ABOUT_TIMELINE_ID,
  en: ABOUT_TIMELINE_EN,
};

const ABOUT_FUN_FACTS_ID = [
  "Solusi paling sederhana yang menyelesaikan masalah selalu lebih baik daripada sistem besar yang tidak terpakai.",
  "Setiap tahap pengerjaan ditunjukkan lewat demo, supaya masukan datang sebelum semuanya selesai.",
  "Data internal klien tidak pernah ditampilkan ke publik tanpa izin.",
] as const;

const ABOUT_FUN_FACTS_EN = [
  "The simplest solution that solves the problem always beats a big system nobody uses.",
  "Every stage of the work is shown through a demo, so feedback comes in before everything is finished.",
  "Clients' internal data is never shown publicly without permission.",
] satisfies Widen<typeof ABOUT_FUN_FACTS_ID>;

export const ABOUT_FUN_FACTS_BY_LOCALE: Record<Locale, readonly string[]> = {
  id: ABOUT_FUN_FACTS_ID,
  en: ABOUT_FUN_FACTS_EN,
};
