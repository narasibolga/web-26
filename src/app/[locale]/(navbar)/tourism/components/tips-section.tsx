import { getTranslations } from "next-intl/server";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";

export async function TipsSection() {
  const t = await getTranslations("tourism");
  const tips = t.raw("tips.items") as string[];

  return (
    <Section
      className="bg-secondary text-secondary-foreground"
      containerClassName="items-center gap-10 text-center"
    >
      <SectionHeading className="max-w-2xl text-balance">
        {t("tips.heading")}
      </SectionHeading>
      <ol className="flex w-full max-w-3xl flex-col">
        {tips.map((tip, index) => (
          <li
            key={tip}
            className="flex items-center gap-4 border-b border-secondary-foreground/20 py-4 text-left font-heading text-xl leading-7 md:text-2xl"
          >
            <span aria-hidden="true" className="text-secondary-foreground/65">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{tip}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
