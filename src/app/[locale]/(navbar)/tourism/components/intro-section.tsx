import { CalendarClockIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getTranslations } from "next-intl/server";

import { PageBreadcrumb } from "@/components/page-breadcrumb";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";

type IntroSectionProps = {
  locale: string;
};

export async function IntroSection({ locale }: IntroSectionProps) {
  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: "tourism" }),
    getTranslations({ locale, namespace: "navbar" }),
  ]);

  return (
    <Section containerClassName="items-center gap-10 pt-8 text-center">
      <PageBreadcrumb
        ariaLabel={tNav("accessibility.breadcrumb")}
        homeLabel={tNav("links.home")}
        currentLabel={t("breadcrumb")}
      />

      <HugeiconsIcon
        icon={CalendarClockIcon}
        size={50}
        strokeWidth={1}
        className="mt-8"
      />
      <SectionHeading className="max-w-3xl text-balance">
        {t("intro.heading")}
      </SectionHeading>
      <p className="max-w-2xl font-heading text-lg leading-8 text-pretty text-muted-foreground">
        {t("intro.description")}
      </p>
    </Section>
  );
}
