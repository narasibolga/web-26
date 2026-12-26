import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

import { SectionHeading } from "../_primitives/section-heading";

export async function CheckboardSection() {
  const t = await getTranslations("checkboard-section");

  return (
    <section className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <div className="relative min-h-80 md:min-h-100">
        <Image
          src="/images/map/pulau-poncan/1.webp"
          alt={t("islandImageAlt")}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      <div className="flex flex-col items-center justify-center gap-6 bg-primary px-6 py-16 text-center text-primary-foreground md:px-12 md:py-24 lg:px-16">
        <SectionHeading>{t("panels.0.heading")}</SectionHeading>
        <p className="max-w-md text-primary-foreground/85">
          {t("panels.0.description")}
        </p>
        <Button variant="outline" render={<Link href="/map" />}>
          {t("panels.0.cta")}
        </Button>
      </div>

      <div className="order-4 flex flex-col items-center justify-center gap-6 bg-secondary px-6 py-16 text-center text-secondary-foreground md:order-none md:px-12 md:py-24 lg:px-16">
        <SectionHeading>{t("panels.1.heading")}</SectionHeading>
        <p className="max-w-md text-secondary-foreground/85">
          {t("panels.1.description")}
        </p>
        <Button variant="default" render={<Link href="/atlas" />}>
          {t("panels.1.cta")}
        </Button>
      </div>

      <div className="relative order-3 min-h-80 md:order-none md:min-h-100">
        <Image
          src="/images/boats.webp"
          alt={t("boatsImageAlt")}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
