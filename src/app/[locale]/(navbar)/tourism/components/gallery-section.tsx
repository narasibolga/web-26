import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { CardCarousel } from "@/app/[locale]/(components)/_primitives/card-carousel";
import { Section } from "@/app/[locale]/(components)/_primitives/section";
import { SectionHeading } from "@/app/[locale]/(components)/_primitives/section-heading";

import { galleryImages } from "../tourism-images";

export async function GallerySection() {
  const t = await getTranslations("tourism");
  const tNav = await getTranslations("navbar");
  const slides = galleryImages.map(({ src, altKey }) => ({
    key: src,
    content: (
      <article className="relative aspect-3/2 overflow-hidden rounded-2xl">
        <Image
          src={src}
          alt={t(`gallery.images.${altKey}`)}
          fill
          sizes="(max-width: 640px) 85vw, (max-width: 768px) 50vw, (max-width: 1024px) 45vw, 28vw"
          className="object-cover"
        />
      </article>
    ),
  }));

  return (
    <Section containerClassName="items-center gap-5 text-center">
      <SectionHeading className="max-w-2xl text-balance">
        {t("gallery.heading")}
      </SectionHeading>
      <CardCarousel
        items={slides}
        className="mt-8 w-full"
        controlButtonClassName="bg-transparent hover:bg-foreground/10"
        previousLabel={tNav("accessibility.previousSlide")}
        nextLabel={tNav("accessibility.nextSlide")}
      />
    </Section>
  );
}
