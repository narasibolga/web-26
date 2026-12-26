import {
  ClipboardPenIcon,
  DollarCircleIcon,
  RunningShoesIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getTranslations } from "next-intl/server";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { Section } from "../../../(components)/_primitives/section";
import { SectionHeading } from "../../../(components)/_primitives/section-heading";

const indicators = {
  signup: { icon: ClipboardPenIcon, labelKey: "signup" },
  recreation: { icon: RunningShoesIcon, labelKey: "recreation" },
  fee: { icon: DollarCircleIcon, labelKey: "fee" },
} as const;

type IndicatorKey = keyof typeof indicators;

const itinerary = [
  {
    periodKey: "morning",
    items: [
      { activityKey: "depart", time: "08.00", indicators: [] },
      {
        activityKey: "beach",
        time: "08.30–10.00",
        indicators: ["recreation", "fee"],
      },
      {
        activityKey: "crossing",
        time: "10.00–10.30",
        indicators: ["signup", "fee"],
      },
      {
        activityKey: "island",
        time: "10.30–14.30",
        indicators: ["recreation", "fee"],
      },
    ],
  },
  {
    periodKey: "afternoon",
    items: [
      { activityKey: "return", time: "14.30–15.00", indicators: [] },
      { activityKey: "lunch", time: "15.00–16.00", indicators: ["fee"] },
      {
        activityKey: "souvenirs",
        time: "16.00–17.20",
        indicators: ["fee"],
      },
    ],
  },
  {
    periodKey: "evening",
    items: [
      { activityKey: "hillTravel", time: "17.20–17.45", indicators: [] },
      {
        activityKey: "sunset",
        time: "17.45–21.00",
        indicators: ["recreation"],
      },
    ],
  },
  {
    periodKey: "night",
    items: [{ activityKey: "finish", time: "21.00", indicators: [] }],
  },
] as const satisfies ReadonlyArray<{
  periodKey: string;
  items: ReadonlyArray<{
    activityKey: string;
    time: string;
    indicators: readonly IndicatorKey[];
  }>;
}>;

export async function TimelineSection() {
  const t = await getTranslations("tourism");
  return (
    <Section
      id="itinerary"
      className="scroll-mt-20 bg-primary text-primary-foreground"
      containerClassName="items-center gap-10 text-center"
    >
      <SectionHeading className="max-w-2xl text-balance">
        {t("timeline.heading")}
      </SectionHeading>

      <div className="flex flex-col items-center gap-2">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-primary-foreground/85">
          {Object.values(indicators).map(({ icon, labelKey }) => (
            <li key={labelKey} className="flex items-center gap-2">
              <HugeiconsIcon
                icon={icon}
                className="size-4"
                aria-hidden="true"
              />
              <span>{t(`timeline.indicators.${labelKey}`)}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs tracking-wider text-primary-foreground/65 uppercase">
          {t("timeline.timezone")}
        </p>
      </div>

      <div className="mt-6 flex w-full max-w-5xl flex-col gap-6 text-left">
        {itinerary.map((period) => (
          <section key={period.periodKey}>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-5">
              <span
                className="w-full border-t border-primary-foreground/40"
                aria-hidden="true"
              />
              <h3 className="font-serif text-2xl italic opacity-70 sm:text-3xl">
                {t(`timeline.periods.${period.periodKey}`)}
              </h3>
              <span
                className="w-full border-t border-primary-foreground/40"
                aria-hidden="true"
              />
            </div>
            <ol className="mt-4">
              {period.items.map((item) => (
                <li
                  key={item.activityKey}
                  className="grid gap-3 border-b border-primary-foreground/20 py-4 last:border-b-0 sm:grid-cols-[12rem_1fr_auto] sm:items-center sm:gap-8"
                >
                  <time className="font-sans text-sm tracking-widest tabular-nums opacity-70">
                    {item.time}
                  </time>
                  <p className="font-heading text-base leading-tight sm:text-2xl">
                    {t(`timeline.items.${item.activityKey}`)}
                  </p>
                  {item.indicators.length > 0 && (
                    <ul className="flex gap-3 text-primary-foreground/70">
                      {item.indicators.map((key) => {
                        const indicator = indicators[key];
                        const label = t(
                          `timeline.indicators.${indicator.labelKey}`,
                        );

                        return (
                          <li key={key}>
                            <Tooltip>
                              <TooltipTrigger
                                render={
                                  <button
                                    type="button"
                                    className="flex size-9 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
                                    aria-label={label}
                                  />
                                }
                              >
                                <HugeiconsIcon
                                  icon={indicator.icon}
                                  className="size-6"
                                  aria-hidden="true"
                                />
                              </TooltipTrigger>
                              <TooltipContent>{label}</TooltipContent>
                            </Tooltip>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </Section>
  );
}
