import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { Spinner } from "@/components/ui/spinner";
import { getClientMessages } from "@/i18n/client-messages";
import type { Locale } from "@/i18n/routing";
import { getLocalizedLocations, locations } from "@/lib/locations";
import {
  buildLocalePageMetadata,
  localeStaticParams,
  serializeJsonLd,
  verifyLocale,
} from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

import { MapPageClient } from "./components/map-page-client";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "map" });
  return buildLocalePageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    segment: "map",
  });
}

export default async function MapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const verified = verifyLocale(locale);
  const t = await getTranslations({ locale: verified, namespace: "map" });
  const messages = await getClientMessages(verified, ["map"]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t("title"),
    description: t("description"),
    url: `${SITE_URL}/${verified}/map`,
    numberOfItems: locations.length,
    itemListElement: locations.map((loc, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Place",
        name: loc.name,
        geo: {
          "@type": "GeoCoordinates",
          latitude: loc.lat,
          longitude: loc.lng,
        },
        url: `${SITE_URL}/${verified}/map?location=${loc.id}`,
      },
    })),
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden overscroll-none">
      <script
        type="application/ld+json"
        // JSON-LD built from developer-authored location data and i18n translations, with `<` escaped.
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <NextIntlClientProvider locale={verified} messages={messages}>
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
              <Spinner aria-label={t("mapLoading")} className="size-6" />
            </div>
          }
        >
          <MapPageClient locations={getLocalizedLocations(verified)} />
        </Suspense>
      </NextIntlClientProvider>
    </div>
  );
}
