import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { buildLocalePageMetadata, localeStaticParams } from "@/lib/metadata";

import { AdventureSection } from "../(components)/adventure-section";
import { CheckboardSection } from "../(components)/checkboard-section";
import { ExperienceSection } from "../(components)/experience-section";
import { Hero } from "../(components)/hero-section";
import { HistorySection } from "../(components)/history-section";
import { InstagramSection } from "../(components)/instagram-section";
import { SponsorsSection } from "../(components)/sponsors-section";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "layout" });
  return buildLocalePageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
  });
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <Hero />
      <ExperienceSection />
      <CheckboardSection />
      <SponsorsSection />
      <AdventureSection />
      <HistorySection />
      <InstagramSection />
    </main>
  );
}
