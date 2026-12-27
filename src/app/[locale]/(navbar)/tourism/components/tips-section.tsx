import { getTranslations } from "next-intl/server";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";

export async function TipsSection() {
  const t = await getTranslations("tourism");
  const tips = t.raw("tips.items") as string[];

  return (
    <Section
      className="bg-surface-tint text-foreground"
      containerClassName="items-center gap-10 text-center"
    >
      <SectionHeading className="max-w-2xl text-balance text-primary">
        {t("tips.heading")}
      </SectionHeading>
      <ul className="flex w-full max-w-3xl flex-col border-t border-primary/15">
        {tips.map((tip) => (
          <li
            key={tip}
            className="border-b border-primary/15 py-4 text-left font-heading text-xl leading-7 text-primary md:text-2xl"
          >
            {tip}
          </li>
        ))}
      </ul>
    </Section>
  );
}
