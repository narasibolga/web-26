import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { type Locale, routing } from "@/i18n/routing";

import { OG_LOCALE_MAP, SITE_NAME, SITE_URL } from "./site";

const SOCIAL_IMAGE_ALT: Record<Locale, string> = {
  en: "NaraSibolga, KKN Sibolga North Sumatra",
  id: "NaraSibolga, KKN Sibolga Sumatera Utara",
};

export function localeStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildBreadcrumbJsonLd({
  locale,
  segment,
  homeLabel,
  currentLabel,
}: {
  locale: string;
  segment: string;
  homeLabel: string;
  currentLabel: string;
}) {
  const verified = verifyLocale(locale);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: homeLabel,
        item: `${SITE_URL}/${verified}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: currentLabel,
        item: `${SITE_URL}/${verified}/${segment}`,
      },
    ],
  };
}

export function buildLocalePageMetadata({
  locale,
  title,
  description,
  segment,
  image,
}: {
  locale: string;
  title: string;
  description: string;
  segment?: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const verified = verifyLocale(locale);
  const url = `${SITE_URL}/${verified}${segment ? `/${segment}` : ""}`;
  const path = segment ? `/${segment}` : "";
  const resolvedImage = image ?? {
    url: `${SITE_URL}/opengraph-image.png`,
    width: 1200,
    height: 630,
    alt: SOCIAL_IMAGE_ALT[verified],
  };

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
      locale: OG_LOCALE_MAP[verified] ?? verified,
      images: [resolvedImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImage],
    },
  };
}

export function createPageMetadata(namespace: string, segment: string) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: Locale }>;
  }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace });
    return buildLocalePageMetadata({
      locale,
      title: t("meta.title"),
      description: t("meta.description"),
      segment,
    });
  };
}

export function verifyLocale(locale: string): Locale {
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}
