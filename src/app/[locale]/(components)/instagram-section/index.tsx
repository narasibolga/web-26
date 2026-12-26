import { Copy01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { INSTAGRAM_URL } from "@/lib/site";

import { Section } from "../_primitives/section";
import { SectionHeading } from "../_primitives/section-heading";

const POST_IDS = ["1", "2", "3", "4"] as const;

export async function InstagramSection() {
  const t = await getTranslations("instagram-section");

  return (
    <Section containerClassName="gap-12">
      <div className="flex flex-col items-center text-center">
        <SectionHeading className="mb-6 text-4xl text-primary md:text-5xl">
          {t("heading")}
        </SectionHeading>

        <Button
          variant="outline-foreground"
          className="px-8"
          render={
            // Button supplies the anchor's text via UI SDK's render prop.
            // react-doctor-disable-next-line react-doctor/anchor-has-content
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("button")}
            />
          }
        >
          {t("button")}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {POST_IDS.map((id) => (
          <a
            key={id}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-square overflow-hidden rounded-2xl md:rounded-3xl"
          >
            <Image
              src={`/images/instagram/${id}.webp`}
              alt={t(`posts.${id}.alt`)}
              fill
              className="object-cover transition-[scale] duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute top-3 right-3 text-white/90 md:top-4 md:right-4">
              <HugeiconsIcon
                icon={Copy01Icon}
                className="size-6 md:size-7"
                aria-hidden="true"
              />
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
