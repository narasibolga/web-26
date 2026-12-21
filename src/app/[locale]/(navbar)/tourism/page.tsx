import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { buildLocalePageMetadata, localeStaticParams } from "@/lib/metadata";

import { CafeDirectorySection } from "./components/cafe-directory-section";
import { DestinationListSection } from "./components/destination-list-section";
import { GallerySection } from "./components/gallery-section";
import { GettingAroundSection } from "./components/getting-around-section";
import { HeroSection } from "./components/hero-section";
import { IntroSection } from "./components/intro-section";
import { PackageOptionsSection } from "./components/package-options-section";
import { PlanningSection } from "./components/planning-section";
import { TimelineSection } from "./components/timeline-section";
import { TipsSection } from "./components/tips-section";
import { UsefulContactsSection } from "./components/useful-contacts-section";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tourism" });

  return buildLocalePageMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    segment: "tourism",
  });
}

export default async function TourismPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main>
      <HeroSection />
      <IntroSection />
      <DestinationListSection />
      <TimelineSection />
      <PlanningSection />
      <PackageOptionsSection />
      <CafeDirectorySection />
      <GettingAroundSection />
      <TipsSection />
      <UsefulContactsSection />
      <GallerySection />
    </main>
  );
}
