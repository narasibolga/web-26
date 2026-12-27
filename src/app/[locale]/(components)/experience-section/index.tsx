import { Compass01Icon, Route01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

import { SectionHeading } from "../_primitives/section-heading";

export async function ExperienceSection() {
  const t = await getTranslations("experience-section");

  return (
    <section className="relative overflow-hidden">
      <Image
        src="/images/map/pantai-pandan/1.webp"
        alt={t("imageAlt")}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/45" />

      <Container className="relative z-10 items-center gap-8 text-center text-white">
        <SectionHeading className="max-w-sm text-white">
          {t("heading")}
        </SectionHeading>
        <p className="max-w-lg text-white/90">{t("description")}</p>

        <div className="mt-8 grid w-full max-w-xl grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col items-center gap-6 rounded-xl bg-secondary p-8 text-secondary-foreground">
            <HugeiconsIcon
              icon={Route01Icon}
              className="size-8"
              aria-hidden="true"
            />
            <h3 className="font-serif text-3xl">{t("cards.0.title")}</h3>
            <p className="text-secondary-foreground/85">
              {t("cards.0.description")}
            </p>
            <Button className="mt-auto" render={<Link href="/tourism" />}>
              {t("cards.0.cta")}
            </Button>
          </div>

          <div className="flex flex-col items-center gap-6 rounded-xl bg-background p-8 text-foreground">
            <HugeiconsIcon
              icon={Compass01Icon}
              className="size-8 text-primary"
              aria-hidden="true"
            />
            <h3 className="font-serif text-3xl text-primary">
              {t("cards.1.title")}
            </h3>
            <p className="text-foreground/80">{t("cards.1.description")}</p>
            <Button
              className="mt-auto"
              variant="outline-foreground"
              render={<Link href="/pathfinder" />}
            >
              {t("cards.1.cta")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
