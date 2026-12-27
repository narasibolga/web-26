import type { ReactNode } from "react";

import { SectionHeading } from "@/app/[locale]/(components)/_primitives/section-heading";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

type ArticleIntroSectionProps = {
  breadcrumbAriaLabel: string;
  homeLabel: string;
  currentLabel: string;
  heading: string;
  subheading: string;
  paragraphs: string[];
  children?: ReactNode;
};

export function ArticleIntroSection({
  breadcrumbAriaLabel,
  homeLabel,
  currentLabel,
  heading,
  subheading,
  paragraphs,
  children,
}: ArticleIntroSectionProps) {
  return (
    <section className="bg-background text-foreground">
      <Container className="items-center gap-6 pt-8 text-center">
        <PageBreadcrumb
          ariaLabel={breadcrumbAriaLabel}
          homeLabel={homeLabel}
          currentLabel={currentLabel}
          className="mb-8"
        />

        <SectionHeading className="max-w-lg text-primary">{heading}</SectionHeading>
        <p className="max-w-md text-xs font-medium tracking-[0.14em] text-primary/80 uppercase">
          {subheading}
        </p>
        <div className="mt-6 flex max-w-prose flex-col gap-6 text-left leading-relaxed md:text-lg md:leading-8">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {children}
      </Container>
    </section>
  );
}
