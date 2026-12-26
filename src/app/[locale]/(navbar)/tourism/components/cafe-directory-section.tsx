import { ExternalLinkIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getTranslations } from "next-intl/server";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";
import { DetailRow } from "./detail-row";

type Cafe = {
  name: string;
  address: string;
  hours: string;
  price: string;
  suitableFor: string;
  contact?: string;
  social?: { label: string; href: string };
};

export async function CafeDirectorySection() {
  const t = await getTranslations("tourism");
  const cafes = t.raw("cafes.items") as Cafe[];

  return (
    <Section
      className="bg-secondary text-secondary-foreground"
      containerClassName="gap-12 md:gap-16"
    >
      <SectionHeading className="text-balance">
        {t("cafes.heading")}
      </SectionHeading>

      <div className="grid border-t border-secondary-foreground/20 md:grid-cols-2">
        {cafes.map((cafe) => (
          <article
            key={cafe.name}
            className="flex flex-col gap-5 border-b border-secondary-foreground/20 py-8 md:odd:border-r md:odd:pr-8 md:even:pl-8"
          >
            <h3 className="font-serif text-3xl leading-tight">{cafe.name}</h3>
            <p className="text-sm leading-6 text-secondary-foreground/70">
              {cafe.address}
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
              <DetailRow
                label={t("cafes.hours")}
                value={cafe.hours}
                labelClassName="text-secondary-foreground/50"
              />
              <DetailRow
                label={t("cafes.price")}
                value={cafe.price}
                labelClassName="text-secondary-foreground/50"
              />
              <DetailRow
                label={t("cafes.suitableFor")}
                value={cafe.suitableFor}
                className="col-span-2"
                labelClassName="text-secondary-foreground/50"
              />
            </dl>
            {(cafe.contact || cafe.social) && (
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-secondary-foreground/15 pt-4 font-heading text-sm">
                {cafe.contact && (
                  <a
                    href={`tel:${cafe.contact.replace(/\s/g, "")}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {cafe.contact}
                  </a>
                )}
                {cafe.social && (
                  <a
                    href={cafe.social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                  >
                    {cafe.social.label}
                    <HugeiconsIcon
                      icon={ExternalLinkIcon}
                      className="size-3.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
