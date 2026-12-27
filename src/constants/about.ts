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

export const ABOUT_CONTENT = {
  eyebrow: "Tentang RensDev",
  heading: "Halo, saya Rendy — orang di balik RensDev.",
  bio: [
    "RensDev adalah praktik pengembangan perangkat lunak yang saya jalankan sendiri. Saya membangun website, dashboard, dan sistem operasional untuk UMKM dan usaha yang mulai kewalahan mengurus data secara manual.",
    "Saya belajar pemrograman secara otodidak dan sampai hari ini masih membangun serta merawat produk sendiri yang dipakai publik. Pengalaman itu yang saya bawa ke setiap proyek: sistem harus benar-benar dipakai, bukan sekadar selesai dibuat.",
    "Karena dikerjakan langsung oleh saya, Anda selalu berbicara dengan orang yang mengerjakan sistemnya — bukan diteruskan ke tim lain. Ruang lingkup dan biaya disepakati tertulis di awal, dan pengerjaan ditunjukkan bertahap lewat demo.",
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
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

export const ABOUT_TIMELINE: TimelineEntry[] = [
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

export const ABOUT_FUN_FACTS: string[] = [
  "Solusi paling sederhana yang menyelesaikan masalah selalu lebih baik daripada sistem besar yang tidak terpakai.",
  "Setiap tahap pengerjaan ditunjukkan lewat demo, supaya masukan datang sebelum semuanya selesai.",
  "Data internal klien tidak pernah ditampilkan ke publik tanpa izin.",
];
