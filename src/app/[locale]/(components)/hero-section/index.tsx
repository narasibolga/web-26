import { getTranslations } from "next-intl/server";

import { Container } from "@/components/layout/container";

import { HeroVideo } from "./hero-video";

export async function Hero() {
  const t = await getTranslations("hero-section");

  return (
    <section className="relative">
      <Container
        className="flex min-h-svh flex-col justify-end gap-4 pb-12 md:pb-16"
        render={<div />}
      >
        <div className="absolute inset-0 z-0">
          <HeroVideo label={t("videoLabel")} />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/35" />
        </div>

        <h1 className="z-10 mx-auto mt-auto max-w-4xl text-center font-serif text-4xl leading-[1.08] tracking-tighter text-balance text-white text-shadow-2xs sm:text-5xl md:text-6xl lg:text-7xl">
          {t("heading")}
        </h1>
        <p className="z-10 mx-auto max-w-xl text-center text-base text-white/85 md:text-lg">
          {t("subtitle")}
        </p>
      </Container>
    </section>
  );
}
