import { Download01Icon, FileViewIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";

import { ArticleIntroSection } from "@/app/[locale]/(components)/_primitives/article-intro-section";
import { ArticleNextSection } from "@/app/[locale]/(components)/_primitives/article-next-section";
import { SectionHeading } from "@/app/[locale]/(components)/_primitives/section-heading";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";

const maps = [
  {
    index: 0,
    id: "slope",
    image: "/images/atlas/slope.webp",
    pdf: "/maps/atlas/slope-map.pdf",
    sizeMb: 4.1,
    className: "bg-surface-tint text-foreground",
    headingClassName: "text-primary",
    buttonVariant: "default" as const,
  },
  {
    index: 1,
    id: "land-use",
    image: "/images/atlas/land-use.webp",
    pdf: "/maps/atlas/land-use-map.pdf",
    sizeMb: 4.1,
    className: "bg-primary text-primary-foreground",
    headingClassName: "text-primary-foreground",
    buttonVariant: "tertiary" as const,
  },
  {
    index: 2,
    id: "flora",
    image: "/images/atlas/flora.webp",
    pdf: "/maps/atlas/flora-distribution-map.pdf",
    sizeMb: 4.3,
    className: "bg-background text-foreground",
    headingClassName: "text-primary",
    buttonVariant: "outline-foreground" as const,
  },
  {
    index: 3,
    id: "landslide",
    image: "/images/atlas/landslide.webp",
    pdf: "/maps/atlas/landslide-map.pdf",
    sizeMb: 3.9,
    className: "bg-surface-tint text-foreground",
    headingClassName: "text-primary",
    buttonVariant: "default" as const,
  },
] as const;

export async function AtlasArticle() {
  const locale = await getLocale();
  const t = await getTranslations("atlas");
  const tNav = await getTranslations("navbar");
  const sizeFormat = new Intl.NumberFormat(
    locale === "id" ? "id-ID" : "en-US",
    {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    },
  );

  return (
    <article>
      <ArticleIntroSection
        breadcrumbAriaLabel={tNav("accessibility.breadcrumb")}
        homeLabel={tNav("links.home")}
        currentLabel={tNav("links.atlas")}
        heading={t("intro.heading")}
        subheading={t("intro.subheading")}
        paragraphs={[t("intro.paragraphs.0"), t("intro.paragraphs.1")]}
      >
        <nav
          aria-label={t("actions.jumpTo")}
          className="mt-4 flex flex-wrap items-center justify-center gap-2"
        >
          {maps.map(({ index, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border border-primary/25 px-4 py-1.5 text-xs font-medium tracking-[0.1em] text-primary uppercase transition-colors outline-none hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary"
            >
              {t(`maps.${index}.title`)}
            </a>
          ))}
        </nav>
      </ArticleIntroSection>

      {maps.map(
        ({
          index,
          id,
          image,
          pdf,
          sizeMb,
          className,
          headingClassName,
          buttonVariant,
        }) => {
          const title = t(`maps.${index}.title`);
          const size = `${sizeFormat.format(sizeMb)} MB`;
          const viewLabel = t("actions.viewPdf", { size });
          return (
            <section
              id={id}
              className={cn("scroll-mt-20", className)}
              key={index}
            >
              <Container className="items-center gap-8 py-24 text-center md:py-32">
                <SectionHeading className={cn("max-w-xl", headingClassName)}>
                  {title}
                </SectionHeading>

                <figure className="w-full max-w-5xl">
                  <a
                    href={pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${viewLabel}: ${title}`}
                    className="group relative block aspect-[842/595] overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-current"
                  >
                    <Image
                      src={image}
                      alt={t(`maps.${index}.imageAlt`)}
                      fill
                      className="object-contain transition-[scale] duration-300 ease-out group-hover:scale-[1.01] motion-reduce:transition-none"
                      sizes="(max-width: 768px) calc(100vw - 2rem), 1024px"
                    />
                  </a>
                  <figcaption className="mt-3 text-xs opacity-75">
                    {t(`maps.${index}.attribution`)}
                  </figcaption>
                </figure>

                <div className="flex max-w-prose flex-col items-center gap-6">
                  <p className="text-left leading-relaxed md:text-lg md:leading-8">
                    {t(`maps.${index}.description`)}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${viewLabel}: ${title}`}
                      className={cn(
                        buttonVariants({ variant: buttonVariant, size: "lg" }),
                      )}
                    >
                      {viewLabel}
                      <HugeiconsIcon
                        icon={FileViewIcon}
                        data-icon="inline-end"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href={pdf}
                      download
                      aria-label={`${t("actions.download")}: ${title}`}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "lg" }),
                        "text-current hover:bg-current/10 hover:text-current",
                      )}
                    >
                      {t("actions.download")}
                      <HugeiconsIcon
                        icon={Download01Icon}
                        data-icon="inline-end"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </Container>
            </section>
          );
        },
      )}

      <ArticleNextSection
        heading={t("next.heading")}
        links={[
          { href: "/map", label: t("next.map"), primary: true },
          { href: "/history", label: t("next.history") },
        ]}
      />
    </article>
  );
}
