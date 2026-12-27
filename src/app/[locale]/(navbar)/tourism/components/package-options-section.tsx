import { ExternalLinkIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { getTranslations } from "next-intl/server";

import { buttonVariants } from "@/components/ui/button";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";

type TourPackage = {
  name: string;
  duration: string;
  price: string;
  provider: string;
  href: string;
};

export async function PackageOptionsSection() {
  const t = await getTranslations("tourism");
  const packages = t.raw("packages.items") as TourPackage[];

  return (
    <Section
      id="packages"
      className="scroll-mt-20 bg-primary-deep text-primary-foreground"
      containerClassName="gap-12 md:gap-16"
    >
      <SectionHeading className="max-w-xl text-balance">
        {t("packages.heading")}
      </SectionHeading>

      <div className="border-t border-background/20">
        {packages.map((item) => (
          <article
            key={`${item.provider}-${item.name}`}
            className="grid gap-5 border-b border-background/20 py-7 md:grid-cols-[1.4fr_0.7fr_0.8fr_auto] md:items-center"
          >
            <div>
              <h3 className="font-serif text-2xl leading-tight md:text-3xl">
                {item.name}
              </h3>
              <p className="mt-1 text-sm text-background/60">{item.provider}</p>
            </div>
            <p className="font-heading text-sm text-background/70 uppercase">
              {item.duration}
            </p>
            <p className="font-heading text-lg">{item.price}</p>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("packages.open")}: ${item.name} (${item.provider})`}
              className={cn(
                buttonVariants({ variant: "tertiary", size: "sm" }),
                "w-fit",
              )}
            >
              {t("packages.open")}
              <HugeiconsIcon
                icon={ExternalLinkIcon}
                data-icon="inline-end"
                aria-hidden="true"
              />
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}
