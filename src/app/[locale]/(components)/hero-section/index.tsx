import { getTranslations } from "next-intl/server";

import { Container } from "@/components/layout/container";

import { HeroVideo } from "./hero-video";

export async function Hero() {
  const t = await getTranslations("hero-section");

  return (
    <section className="relative">
      <Container
        className="flex min-h-svh flex-col justify-end"
        render={<div />}
      >
        <div className="absolute inset-0 z-0">
          <HeroVideo label={t("videoLabel")} />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <h1 className="z-10 mt-auto text-center font-serif text-5xl tracking-tighter text-white text-shadow-2xs">
          {t("heading")}
        </h1>
      </Container>
    </section>
  );
}
