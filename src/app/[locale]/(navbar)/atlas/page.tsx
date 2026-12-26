import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageHero } from "@/app/[locale]/(components)/_primitives/page-hero";
import type { Locale } from "@/i18n/routing";
import { buildLocalePageMetadata, localeStaticParams } from "@/lib/metadata";

import { AtlasArticle } from "./(components)/atlas-content/atlas-article";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "atlas" });

  return buildLocalePageMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    segment: "atlas",
  });
}

export default async function AtlasPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "atlas" });

  return (
    <main>
      <PageHero
        imageSrc="/images/cover.webp"
        imageAlt={t("hero.imageAlt")}
        heading={t("hero.heading")}
        scrimClassName="from-black/75 via-black/25 to-black/45"
      />
      <AtlasArticle />
    </main>
  );
}
