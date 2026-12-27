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

export const SERVICES: FeatureCard[] = [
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

export const WORK_PROCESS = [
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
