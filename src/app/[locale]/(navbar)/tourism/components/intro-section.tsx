import { getTranslations } from "next-intl/server";

import { PageBreadcrumb } from "@/components/page-breadcrumb";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";

const JUMP_LINKS = [
  { key: "itinerary", href: "#itinerary" },
  { key: "planning", href: "#planning" },
  { key: "packages", href: "#packages" },
  { key: "cafes", href: "#cafes" },
  { key: "transport", href: "#transport" },
  { key: "contacts", href: "#contacts" },
] as const;

export async function IntroSection() {
  const [t, tNav] = await Promise.all([
    getTranslations("tourism"),
    getTranslations("navbar"),
  ]);

  return (
    <Section containerClassName="items-center gap-8 pt-8 text-center">
      <PageBreadcrumb
        ariaLabel={tNav("accessibility.breadcrumb")}
        homeLabel={tNav("links.home")}
        currentLabel={t("breadcrumb")}
      />

      <SectionHeading className="mt-6 max-w-3xl text-balance text-primary">
        {t("intro.heading")}
      </SectionHeading>
      <p className="max-w-2xl text-lg leading-8 text-pretty text-muted-foreground">
        {t("intro.description")}
      </p>

      <nav
        aria-label={t("jumpLinks.label")}
        className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-primary/15 pt-6 text-xs font-medium tracking-[0.12em] text-primary/80 uppercase"
      >
        {JUMP_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="py-1 transition-colors hover:text-primary"
          >
            {t(`jumpLinks.${link.key}`)}
          </a>
        ))}
      </nav>
    </Section>
  );
}
