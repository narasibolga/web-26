import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageHero } from "@/app/[locale]/(components)/_primitives/page-hero";
import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import {
  buildBreadcrumbJsonLd,
  createPageMetadata,
  localeStaticParams,
} from "@/lib/metadata";

import { ProgramsComingSoonIllustration } from "./(components)/programs-coming-soon-illustration";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;
export const generateMetadata = createPageMetadata("programs", "programs");

export default async function ProgramsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "programs" });
  const tNav = await getTranslations({ locale, namespace: "navbar" });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd({
          locale,
          segment: "programs",
          homeLabel: tNav("links.home"),
          currentLabel: tNav("links.programs"),
        })}
      />
      <PageHero
        imageSrc="/images/programs/cover.webp"
        imageAlt={t("hero.imageAlt")}
        heading={t("hero.heading")}
        containerClassName="pb-6"
        headingClassName="mb-4"
      />

      <section className="bg-background">
        <Container className="pt-8 pb-20">
          <PageBreadcrumb
            ariaLabel={tNav("accessibility.breadcrumb")}
            homeLabel={tNav("links.home")}
            currentLabel={tNav("links.programs")}
            className="mb-8"
          />
          <div className="mx-auto min-h-[40svh] max-w-md rounded-xs">
            <Empty>
              <EmptyHeader>
                <EmptyMedia>
                  <ProgramsComingSoonIllustration />
                </EmptyMedia>
                <EmptyTitle>{t("comingSoon.title")}</EmptyTitle>
                <EmptyDescription>
                  {t("comingSoon.description")}
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent className="flex-row flex-wrap justify-center gap-2">
                <Button render={<Link href="/gallery" />}>
                  {t("comingSoon.gallery")}
                </Button>
                <Button
                  variant="outline-foreground"
                  render={<Link href="/map" />}
                >
                  {t("comingSoon.map")}
                </Button>
                <Button
                  variant="outline-foreground"
                  render={<Link href="/atlas" />}
                >
                  {t("comingSoon.atlas")}
                </Button>
              </EmptyContent>
            </Empty>
          </div>
        </Container>
      </section>
    </>
  );
}
