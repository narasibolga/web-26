import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Container } from "@/components/layout/container";

export async function HistoryHeroSection() {
  const t = await getTranslations("history");

  return (
    <section className="relative">
      <Container
        className="flex min-h-[80svh] flex-col justify-end"
        render={<div />}
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/sibolga-panorama-1928.jpg"
            alt={t("hero.imageAlt")}
            fill
            priority
            className="pointer-events-none h-full w-full object-cover select-none"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/40" />
        </div>

        <h1 className="z-10 mt-auto text-center font-serif text-5xl tracking-tighter text-white text-shadow-2xs">
          {t("hero.heading")}
        </h1>
      </Container>
    </section>
  );
}
