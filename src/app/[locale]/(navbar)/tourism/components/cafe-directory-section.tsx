import { ExternalLinkIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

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

const CAFE_LOCATION_IDS: Record<string, string> = {
  "Matahari Coffee and Resto": "matahari-coffee-and-resto",
  "Kedai Kopi Bahagia": "kedai-kopi-bahagia",
};

function toTelHref(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.startsWith("0") ? `tel:+62${digits.slice(1)}` : `tel:${digits}`;
}

export async function CafeDirectorySection() {
  const t = await getTranslations("tourism");
  const cafes = t.raw("cafes.items") as Cafe[];

  return (
    <Section
      id="cafes"
      className="scroll-mt-20 bg-secondary text-secondary-foreground"
      containerClassName="gap-12 md:gap-16"
    >
      <SectionHeading className="text-balance">
        {t("cafes.heading")}
      </SectionHeading>

      <div className="grid border-t border-secondary-foreground/20 md:grid-cols-2">
        {cafes.map((cafe) => {
          const locationId = CAFE_LOCATION_IDS[cafe.name];
          return (
            <article
              key={cafe.name}
              className="flex flex-col gap-5 border-b border-secondary-foreground/20 py-8 md:odd:border-r md:odd:pr-8 md:even:pl-8 md:[&:last-child:nth-child(odd)]:border-r-0"
            >
              <h3 className="font-serif text-3xl leading-tight">{cafe.name}</h3>
              <p className="text-sm leading-6 text-secondary-foreground/80">
                {cafe.address}
              </p>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                <DetailRow
                  label={t("cafes.hours")}
                  value={cafe.hours}
                  labelClassName="text-secondary-foreground/85"
                />
                <DetailRow
                  label={t("cafes.price")}
                  value={cafe.price}
                  labelClassName="text-secondary-foreground/85"
                />
                <DetailRow
                  label={t("cafes.suitableFor")}
                  value={cafe.suitableFor}
                  className="col-span-2"
                  labelClassName="text-secondary-foreground/85"
                />
              </dl>
              {(cafe.contact || cafe.social || locationId) && (
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-secondary-foreground/15 pt-4 text-xs font-medium tracking-[0.12em] uppercase">
                  {cafe.contact && (
                    <a
                      href={toTelHref(cafe.contact)}
                      className="tabular-nums underline-offset-4 hover:underline"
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
                  {locationId && (
                    <Link
                      href={{
                        pathname: "/map",
                        query: { location: locationId },
                      }}
                      className="underline-offset-4 hover:underline"
                    >
                      {t("viewOnMap")}
                    </Link>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
