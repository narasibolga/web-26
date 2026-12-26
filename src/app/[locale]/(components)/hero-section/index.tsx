import { getTranslations } from "next-intl/server";

import { Container } from "@/components/layout/container";

export async function Hero() {
  const t = await getTranslations("hero-section");

  return (
    <section className="relative">
      <Container
        className="flex min-h-svh flex-col justify-end"
        render={<div />}
      >
        <div className="absolute inset-0 z-0">
          <video
            aria-label={t("videoLabel")}
            autoPlay
            muted
            loop
            playsInline
            poster="/images/cover.webp"
            preload="metadata"
            className="pointer-events-none h-full w-full object-cover select-none"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <h1 className="z-10 mt-auto text-center font-serif text-5xl tracking-tighter text-white text-shadow-2xs">
          {t("heading")}
        </h1>
      </Container>
    </section>
  );
}
