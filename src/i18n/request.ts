import { getRequestConfig } from "next-intl/server";

import { type Locale, routing } from "./routing";

type JsonModule = { default: Record<string, unknown> };

const entry = (ns: string) => (m: JsonModule) => [ns, m.default] as const;

async function loadMessagesForLocale(
  locale: Locale,
): Promise<Record<string, unknown>> {
  const entries = await Promise.all([
    import(
      `@/app/[locale]/(components)/adventure-section/messages/${locale}.json`
    ).then(entry("adventure-section")),
    import(
      `@/app/[locale]/(components)/checkboard-section/messages/${locale}.json`
    ).then(entry("checkboard-section")),
    import(
      `@/app/[locale]/(components)/experience-section/messages/${locale}.json`
    ).then(entry("experience-section")),
    import(`@/app/[locale]/(components)/footer/messages/${locale}.json`).then(
      entry("footer"),
    ),
    import(
      `@/app/[locale]/(components)/hero-section/messages/${locale}.json`
    ).then(entry("hero-section")),
    import(
      `@/app/[locale]/(components)/history-section/messages/${locale}.json`
    ).then(entry("history-section")),
    import(
      `@/app/[locale]/(components)/instagram-section/messages/${locale}.json`
    ).then(entry("instagram-section")),
    import(`@/app/[locale]/(components)/navbar/messages/${locale}.json`).then(
      entry("navbar"),
    ),
    import(
      `@/app/[locale]/(components)/sponsors-section/messages/${locale}.json`
    ).then(entry("sponsors-section")),
    import(`@/app/[locale]/(navbar)/atlas/messages/${locale}.json`).then(
      entry("atlas"),
    ),
    import(`@/app/[locale]/(navbar)/gallery/messages/${locale}.json`).then(
      entry("gallery"),
    ),
    import(`@/app/[locale]/(navbar)/history/messages/${locale}.json`).then(
      entry("history"),
    ),
    import(`@/app/[locale]/(navbar)/pathfinder/messages/${locale}.json`).then(
      entry("pathfinder"),
    ),
    import(`@/app/[locale]/(navbar)/programs/messages/${locale}.json`).then(
      entry("programs"),
    ),
    import(`@/app/[locale]/(navbar)/tourism/messages/${locale}.json`).then(
      entry("tourism"),
    ),
    import(`@/app/[locale]/(no-navbar)/map/messages/${locale}.json`).then(
      entry("map"),
    ),
    import(`@/app/[locale]/layout/messages/${locale}.json`).then(
      entry("layout"),
    ),
    import(`@/app/[locale]/not-found/messages/${locale}.json`).then(
      entry("not-found"),
    ),
  ]);

  return Object.fromEntries(entries);
}

function isLocale(value: string | undefined): value is Locale {
  return (
    typeof value === "string" &&
    (routing.locales as readonly string[]).includes(value)
  );
}

export default getRequestConfig(async ({ requestLocale }) => {
  // the guard below uses the awaited `requested` value, so the await cannot be deferred past it.
  // react-doctor-disable-next-line react-doctor/async-defer-await
  const requested = await requestLocale;
  const locale = isLocale(requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: await loadMessagesForLocale(locale),
  };
});
