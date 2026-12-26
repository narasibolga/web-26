import { getTranslations } from "next-intl/server";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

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
          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/35" />
        </div>

        <h1 className="z-10 mx-auto mt-auto max-w-4xl text-center font-serif text-4xl leading-[1.08] tracking-tighter text-balance text-white text-shadow-2xs sm:text-5xl md:text-6xl lg:text-7xl">
          {t("heading")}
        </h1>
        <p className="z-10 mx-auto max-w-xl text-center text-base text-white/85 md:text-lg">
          {t("subtitle")}
        </p>
        <div className="z-10 mt-2 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="tertiary"
            size="lg"
            render={<Link href="/map" />}
            className="px-7"
          >
            {t("exploreMap")}
          </Button>
          <Button
            variant="transparent"
            size="lg"
            render={<Link href="/pathfinder" />}
            className="border border-white/35 bg-black/25 px-7 text-white backdrop-blur-xs hover:bg-white/15"
          >
            {t("takePathfinder")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
