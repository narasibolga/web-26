import { getTranslations } from "next-intl/server";

import { PageBreadcrumb } from "@/components/page-breadcrumb";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";

export async function IntroSection() {
  const [t, tNav] = await Promise.all([
    getTranslations("tourism"),
    getTranslations("navbar"),
  ]);

  return (
    <Section containerClassName="items-center gap-10 pt-8 text-center">
      <PageBreadcrumb
        ariaLabel={tNav("accessibility.breadcrumb")}
        homeLabel={tNav("links.home")}
        currentLabel={t("breadcrumb")}
      />

      <SectionHeading className="mt-8 max-w-3xl text-balance">
        {t("intro.heading")}
      </SectionHeading>
      <p className="max-w-2xl font-heading text-lg leading-8 text-pretty text-muted-foreground">
        {t("intro.description")}
      </p>
    </Section>
  );
}
