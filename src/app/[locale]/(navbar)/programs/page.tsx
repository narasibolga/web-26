import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PageHero } from "@/app/[locale]/(components)/_primitives/page-hero";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/page-breadcrumb";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import type { Locale } from "@/i18n/routing";
import { buildLocalePageMetadata, localeStaticParams } from "@/lib/metadata";

import { ProgramsComingSoonIllustration } from "./(components)/programs-coming-soon-illustration";

type Props = { params: Promise<{ locale: Locale }> };

export const generateStaticParams = localeStaticParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "programs" });
  return buildLocalePageMetadata({
    locale,
    title: t("meta.title"),
    description: t("meta.description"),
    segment: "programs",
  });
}

export default async function ProgramsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "programs" });
  const tNav = await getTranslations({ locale, namespace: "navbar" });

  return (
    <main>
      <PageHero
        imageSrc="/images/programs/cover.webp"
        imageAlt={t("hero.imageAlt")}
        heading={t("hero.heading")}
        containerClassName="pb-6"
        headingClassName="mb-4"
      />

      <section className="bg-background">
        <Container className="pt-8">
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
            </Empty>
          </div>
        </Container>
      </section>
    </main>
  );
}
