import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

import { SectionHeading } from "../_primitives/section-heading";

export async function HistorySection() {
  const t = await getTranslations("history-section");

  return (
    <section className="relative overflow-hidden">
      <Image
        src="/images/sibolga-bay-1880-1910.webp"
        alt={t("imageAlt")}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/40 to-black/50" />

      <Container className="relative z-10 min-h-[50vh] items-center justify-center text-center text-white">
        <SectionHeading className="max-w-xl text-white">
          {t("heading")}
        </SectionHeading>

        <Button
          variant="secondary"
          className="mt-8 border-white bg-transparent px-8 text-white uppercase hover:bg-white/10"
          render={<Link href="/history" />}
        >
          {t("button")}
        </Button>
      </Container>
    </section>
  );
}
