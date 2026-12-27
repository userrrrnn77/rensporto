// src/components/common/Title.tsx
import { Helmet } from "react-helmet-async";
import { useLocale } from "@/context/LocaleContext";

interface TitleProps {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  raw?: boolean;
}

const SITE_URL = "https://rensdev.my.id";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export function Title({
  title,
  description,
  path = "/",
  image,
  raw = false,
}: TitleProps) {
  const { locale, t } = useLocale();
  const metaDescription = description ?? t.meta.defaultDescription;
  const fullTitle = raw ? title : `${title} | RensDev`;
  const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : DEFAULT_IMAGE;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:locale" content={locale === "en" ? "en_US" : "id_ID"} />
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
