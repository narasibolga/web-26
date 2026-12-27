import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Marquee } from "@/components/ui/marquee";

import { SectionHeading } from "../_primitives/section-heading";

const sponsors = [
  { src: "/images/sponsors/gik.webp", alt: "GIK" },
  { src: "/images/sponsors/pacific-paint.webp", alt: "Pacific Paint" },
  { src: "/images/sponsors/pepsodent.webp", alt: "Pepsodent" },
  { src: "/images/sponsors/pertamina.webp", alt: "Pertamina" },
  { src: "/images/sponsors/rexona.webp", alt: "Rexona" },
];

export async function SponsorsSection() {
  const t = await getTranslations("sponsors-section");

  return (
    <section className="bg-background">
      <Container className="items-center gap-10 overflow-hidden">
        <SectionHeading className="text-center text-primary">
          {t("heading")}
        </SectionHeading>

        <div className="relative w-full">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-background to-transparent md:w-16"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-background to-transparent md:w-16"
            aria-hidden="true"
          />

          <Marquee pauseOnHover className="[--duration:30s] [--gap:1rem]">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor.src}
                className="relative flex h-28 w-52 shrink-0 items-center justify-center rounded-xl border border-border bg-white px-6 md:h-32 md:w-60"
              >
                <Image
                  src={sponsor.src}
                  alt={sponsor.alt}
                  width={160}
                  height={80}
                  className="h-auto max-h-14 w-auto max-w-full object-contain md:max-h-16"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </Container>
    </section>
  );
}
