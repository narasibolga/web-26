import { cn } from "cn";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { ArticleIntroSection } from "@/app/[locale]/(components)/_primitives/article-intro-section";
import { ArticleNextSection } from "@/app/[locale]/(components)/_primitives/article-next-section";
import { SectionHeading } from "@/app/[locale]/(components)/_primitives/section-heading";
import { Container } from "@/components/layout/container";

const eras = [
  {
    index: 0,
    image: "/images/fort-tapanoeli-poncan-ketek.webp",
    className: "bg-surface-tint text-foreground",
    accentClassName: "text-primary",
  },
  {
    index: 1,
    image: "/images/sibolga-european-quarter-1917.webp",
    className: "bg-primary text-primary-foreground",
    accentClassName: "text-primary-foreground",
  },
  {
    index: 2,
    image: "/images/sibolga-1900s.webp",
    className: "bg-background text-foreground",
    accentClassName: "text-primary",
  },
] as const;

export async function HistoryArticle() {
  const t = await getTranslations("history");
  const tNav = await getTranslations("navbar");

  return (
    <article>
      <ArticleIntroSection
        breadcrumbAriaLabel={tNav("accessibility.breadcrumb")}
        homeLabel={tNav("links.home")}
        currentLabel={tNav("links.history")}
        heading={t("intro.heading")}
        subheading={t("intro.subheading")}
        paragraphs={[t("intro.paragraphs.0"), t("intro.paragraphs.1")]}
      />

      {eras.map(({ index, image, className, accentClassName }) => (
        <section className={className} key={index}>
          <Container className="items-center gap-8 py-24 text-center md:py-32">
            <div className="flex max-w-xl flex-col items-center gap-3">
              <p
                className={cn(
                  "text-xs font-medium tracking-[0.16em] uppercase opacity-75",
                  accentClassName,
                )}
              >
                {t(`eras.${index}.year`)}
              </p>
              <SectionHeading
                className={cn("max-[22rem]:text-4xl", accentClassName)}
              >
                {t(`eras.${index}.title`)}
              </SectionHeading>
            </div>

            <figure className="w-full max-w-2xl">
              <div className="relative aspect-3/2 overflow-hidden rounded-xl">
                <Image
                  src={image}
                  alt={t(`eras.${index}.imageAlt`)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) calc(100vw - 2rem), 672px"
                />
              </div>
              <figcaption className="mt-3 text-xs opacity-75">
                {t(`eras.${index}.attribution`)}
              </figcaption>
            </figure>

            <p className="max-w-prose text-left leading-relaxed md:text-lg md:leading-8">
              {t(`eras.${index}.description`)}
            </p>
          </Container>
        </section>
      ))}

      <ArticleNextSection
        heading={t("next.heading")}
        links={[
          {
            href: "/map?category=sejarah-rekreasi",
            label: t("next.map"),
            primary: true,
          },
          { href: "/atlas", label: t("next.atlas") },
        ]}
      />
    </article>
  );
}
