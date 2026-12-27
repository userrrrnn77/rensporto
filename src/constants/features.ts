import type { Locale, Widen } from "@/i18n/locale";

export type FeatureCard = {
  title: string;
  description: string;
  icon:
    | "server"
    | "layout"
    | "smartphone"
    | "database"
    | "cloud"
    | "lock"
    | "shield";
};

const SERVICES_ID: FeatureCard[] = [
  {
    title: "Website & CMS",
    description:
      "Website usaha yang isinya bisa Anda ubah sendiri lewat dashboard — tanpa harus menghubungi developer setiap kali ada perubahan teks, foto, atau layanan.",
    icon: "layout",
  },
  {
    title: "Sistem Operasional Custom",
    description:
      "Absensi, monitoring cabang, pencatatan pemasukan, dan rekap otomatis dalam satu sistem, menggantikan laporan manual yang tersebar di chat dan spreadsheet.",
    icon: "database",
  },
  {
    title: "Pengembangan & Maintenance",
    description:
      "Perbaikan, penambahan fitur, dan pendampingan teknis untuk website atau sistem yang sudah berjalan, dibicarakan sesuai kebutuhan dan ruang lingkupnya.",
    icon: "shield",
  },
];

const SERVICES_EN = [
  {
    title: "Website & CMS",
    description:
      "A business website you can update yourself through a dashboard — no need to call a developer every time text, photos, or services change.",
    icon: "layout",
  },
  {
    title: "Custom Operational Systems",
    description:
      "Attendance, branch monitoring, income tracking, and automatic reports in one system, replacing manual reports scattered across chats and spreadsheets.",
    icon: "database",
  },
  {
    title: "Development & Maintenance",
    description:
      "Fixes, new features, and technical support for websites or systems already running, scoped and discussed around what you actually need.",
    icon: "shield",
  },
] satisfies FeatureCard[];

export const SERVICES_BY_LOCALE: Record<Locale, FeatureCard[]> = {
  id: SERVICES_ID,
  en: SERVICES_EN,
};

const WORK_PROCESS_ID = [
  {
    title: "Konsultasi",
    description:
      "Ceritakan masalah dan kebutuhan Anda. Kami bantu petakan solusi paling sederhana yang benar-benar menyelesaikan masalahnya.",
  },
  {
    title: "Penawaran tertulis",
    description:
      "Ruang lingkup, biaya, dan tahapan pengerjaan disepakati di awal secara tertulis, supaya tidak ada kejutan di tengah jalan.",
  },
  {
    title: "Pengerjaan bertahap",
    description:
      "Pekerjaan ditunjukkan lewat demo di setiap tahap, jadi Anda bisa memberi masukan sebelum semuanya selesai.",
  },
  {
    title: "Serah terima & panduan",
    description:
      "Sistem diserahkan beserta panduan penggunaan, dan Anda tahu cara mengoperasikannya tanpa bergantung penuh pada kami.",
  },
] as const;

export type WorkProcess = Widen<typeof WORK_PROCESS_ID>;

const WORK_PROCESS_EN = [
  {
    title: "Consultation",
    description:
      "Tell us about your problem and what you need. We'll help map out the simplest solution that actually solves it.",
  },
  {
    title: "Written quote",
    description:
      "Scope, cost, and timeline are agreed in writing up front, so there are no surprises halfway through.",
  },
  {
    title: "Built in stages",
    description:
      "Work is shown through demos at every stage, so you can give feedback before everything is finished.",
  },
  {
    title: "Handover & guide",
    description:
      "The system is handed over with a usage guide, and you'll know how to run it without depending on us for everything.",
  },
] satisfies WorkProcess;

export const WORK_PROCESS_BY_LOCALE: Record<Locale, WorkProcess> = {
  id: WORK_PROCESS_ID,
  en: WORK_PROCESS_EN,
};
