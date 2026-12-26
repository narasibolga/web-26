import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageHero } from "@/app/[locale]/(components)/_primitives/page-hero";
import { JsonLd } from "@/components/json-ld";
import type { Locale } from "@/i18n/routing";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  localeStaticParams,
} from "@/lib/metadata";

import { CafeDirectorySection } from "./components/cafe-directory-section";
import { DestinationListSection } from "./components/destination-list-section";
import { GallerySection } from "./components/gallery-section";
import { GettingAroundSection } from "./components/getting-around-section";
import { IntroSection } from "./components/intro-section";
import { PackageOptionsSection } from "./components/package-options-section";
import { PlanningSection } from "./components/planning-section";
import { TimelineSection } from "./components/timeline-section";
import { TipsSection } from "./components/tips-section";
import { UsefulContactsSection } from "./components/useful-contacts-section";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;
export const generateMetadata = createPageMetadata("tourism", "tourism");

export default async function TourismPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "tourism" });
  const tNav = await getTranslations({ locale, namespace: "navbar" });
  const facts = t.raw("hero.facts") as string[];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd({
          locale,
          segment: "tourism",
          homeLabel: tNav("links.home"),
          currentLabel: tNav("links.tourism"),
        })}
      />
      <PageHero
        imageSrc="/images/tourism-package/cover.webp"
        imageAlt={t("hero.imageAlt")}
        heading={t("hero.heading")}
        scrimClassName="from-black/75 via-black/20 to-black/45"
        containerClassName="pb-6"
        headingClassName="max-w-3xl mx-auto md:text-6xl"
      >
        <div className="z-10 mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-white uppercase">
          {facts.map((fact) => (
            <span key={fact}>{fact}</span>
          ))}
        </div>
      </PageHero>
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
    </>
  );
}
