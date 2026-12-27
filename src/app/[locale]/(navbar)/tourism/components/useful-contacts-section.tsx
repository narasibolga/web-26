import { Call02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getTranslations } from "next-intl/server";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";
import { CopyNumberButton } from "./copy-number-button";

type Contact = {
  name: string;
  numbers: { number: string; href: string }[];
  action: "call" | "message";
};

const actionIcons = {
  call: Call02Icon,
  message: WhatsappIcon,
};

export async function UsefulContactsSection() {
  const t = await getTranslations("tourism");
  const contacts = t.raw("contacts.items") as Contact[];

  return (
    <Section
      id="contacts"
      className="scroll-mt-20 bg-primary text-primary-foreground"
      containerClassName="gap-10 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-16"
    >
      <SectionHeading className="text-balance">
        {t("contacts.heading")}
      </SectionHeading>

      <ul className="divide-y divide-primary/15 rounded-xl bg-primary-foreground px-6 py-2 text-foreground sm:px-8">
        {contacts.map((contact) => (
          <li
            key={contact.name}
            className="flex flex-col gap-x-6 py-2 sm:flex-row sm:justify-between"
          >
            <span className="py-2 leading-7">{contact.name}</span>
            <span className="flex flex-col">
              {contact.numbers.map(({ number, href }) => {
                const isExternal = href.startsWith("http");
                return (
                  <span
                    key={href}
                    className="flex items-center justify-between gap-2 sm:justify-end"
                  >
                    <a
                      href={href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-3 py-2 text-xl leading-7 font-medium text-primary tabular-nums underline-offset-4 hover:underline"
                    >
                      {number}
                      <HugeiconsIcon
                        icon={actionIcons[contact.action]}
                        className="size-5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="sr-only">
                        {t(`contacts.${contact.action}`)} {contact.name}
                      </span>
                    </a>
                    <CopyNumberButton
                      number={number}
                      copyLabel={t("contacts.copy")}
                      copiedLabel={t("contacts.copied")}
                    />
                  </span>
                );
              })}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
