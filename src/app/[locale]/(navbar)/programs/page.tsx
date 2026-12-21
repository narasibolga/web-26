import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";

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
      <section className="relative">
        <Container
          className="flex min-h-[80svh] flex-col justify-end pb-6"
          render={<div />}
        >
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/programs/cover.webp"
              alt={t("hero.imageAlt")}
              fill
              preload
              className="pointer-events-none h-full w-full object-cover select-none"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/40" />
          </div>

          <h1 className="z-10 mt-auto mb-4 text-center font-serif text-5xl tracking-tighter text-white text-shadow-2xs">
            {t("hero.heading")}
          </h1>
        </Container>
      </section>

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
