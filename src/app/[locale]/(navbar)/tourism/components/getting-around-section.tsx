import {
  Bus01Icon,
  Car01Icon,
  SmartPhone01Icon,
  Taxi02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getTranslations } from "next-intl/server";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";
import { DetailRow } from "./detail-row";

type Transport = {
  name: string;
  coverage: string;
  payment: string;
  note: string;
};

const transportIcons = [Taxi02Icon, Bus01Icon, Car01Icon, SmartPhone01Icon];

export async function GettingAroundSection() {
  const t = await getTranslations("tourism");
  const transports = t.raw("transport.items") as Transport[];

  return (
    <Section
      id="transport"
      className="scroll-mt-20 bg-background text-foreground"
      containerClassName="gap-12 md:gap-16"
    >
      <SectionHeading className="max-w-3xl text-balance">
        {t("transport.heading")}
      </SectionHeading>

      <div className="grid gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-2 lg:grid-cols-4">
        {transports.map((item, index) => (
          <article
            key={item.name}
            className="flex flex-col bg-background p-7 md:min-h-80"
          >
            <HugeiconsIcon
              icon={transportIcons[index] ?? Car01Icon}
              className="mb-10 size-9"
              strokeWidth={1.2}
              aria-hidden="true"
            />
            <h3 className="font-serif text-3xl">{item.name}</h3>
            <dl className="mt-6 flex flex-col gap-4 text-sm">
              <DetailRow
                label={t("transport.coverage")}
                value={item.coverage}
                labelClassName="text-muted-foreground"
              />
              <DetailRow
                label={t("transport.payment")}
                value={item.payment}
                labelClassName="text-muted-foreground"
              />
            </dl>
            <p className="mt-auto border-t border-border pt-5 text-sm leading-6 text-foreground/60">
              {item.note}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
