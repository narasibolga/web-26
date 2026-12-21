import { getTranslations } from "next-intl/server";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";
import { galleryImages } from "../tourism-images";
import { GalleryCarousel } from "./gallery-carousel";

export async function GallerySection() {
  const t = await getTranslations("tourism");
  const images = galleryImages.map(({ src, altKey }) => ({
    src,
    alt: t(`gallery.images.${altKey}`),
  }));

  return (
    <Section containerClassName="items-center gap-5 text-center">
      <SectionHeading className="max-w-2xl text-balance">
        {t("gallery.heading")}
      </SectionHeading>
      <GalleryCarousel images={images} />
    </Section>
  );
}
