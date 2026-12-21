import { getTranslations, setRequestLocale } from "next-intl/server";

import { Container } from "@/components/layout/container";
import type { Locale } from "@/i18n/routing";

type Props = { locale: Locale };

export async function Hero({ locale }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "hero-section" });

  return (
    <section className="relative">
      <Container
        className="flex min-h-screen flex-col justify-end"
        render={<div />}
      >
        <div className="absolute inset-0 z-0">
          <video
            aria-label={t("videoLabel")}
            autoPlay
            muted
            loop
            playsInline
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
