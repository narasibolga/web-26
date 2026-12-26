import type { Metadata } from "next";
import { hasLocale } from "next-intl";

import { type Locale, routing } from "@/i18n/routing";

import { OG_LOCALE_MAP, SITE_NAME, SITE_URL } from "./site";

const SOCIAL_IMAGE = {
  url: `${SITE_URL}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: "NaraSibolga, KKN Sibolga North Sumatra",
} as const;

export function localeStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export function buildLocalePageMetadata({
  locale,
  title,
  description,
  segment,
  image = SOCIAL_IMAGE,
}: {
  locale: string;
  title: string;
  description: string;
  segment?: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const url = `${SITE_URL}/${locale}${segment ? `/${segment}` : ""}`;
  const path = segment ? `/${segment}` : "";

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`]),
        ),
        "x-default": `${SITE_URL}/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: OG_LOCALE_MAP[locale] ?? locale,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function verifyLocale(locale: string): Locale {
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}
