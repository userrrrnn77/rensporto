import type { Locale } from "@/i18n/locale";

export type SocialPlatform = "github" | "instagram" | "tiktok" | "email";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

// Platform names are proper nouns, identical in both locales.
const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "github",
    label: "GitHub",
    href: "https://github.com/userrrrnn77",
  },
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://instagram.com/userrrrnn77",
  },
  {
    platform: "tiktok",
    label: "TikTok",
    href: "https://tiktok.com/@userrrrnn77",
  },
  {
    platform: "email",
    label: "Email",
    href: "mailto:developer@rensdev.my.id",
  },
];

export const SOCIAL_LINKS_BY_LOCALE: Record<Locale, SocialLink[]> = {
  id: SOCIAL_LINKS,
  en: SOCIAL_LINKS,
};
