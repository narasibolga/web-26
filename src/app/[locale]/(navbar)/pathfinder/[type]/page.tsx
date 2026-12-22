import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { buildLocalePageMetadata } from "@/lib/metadata";
import { archetypeCodes, archetypePhotos } from "@/lib/pathfinder";
import { SITE_URL } from "@/lib/site";

import { Scene } from "../components/scene";

type Props = { params: Promise<{ locale: Locale; type: string }> };

export function generateStaticParams() {
  return archetypeCodes.map((code) => ({ type: code.toLowerCase() }));
}

function findCode(type: string) {
  const code = archetypeCodes.find((c) => c.toLowerCase() === type);
  if (!code) notFound();
  return code;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, type } = await params;
  const code = findCode(type);
  const t = await getTranslations({ locale, namespace: "pathfinder" });
  const name = t(`archetypes.${code}.name` as const);
  return buildLocalePageMetadata({
    locale,
    title: t("shareText", { name }),
    description: t(`archetypes.${code}.blurb` as const),
    segment: `pathfinder/${type}`,
    image: {
      // JPEG copies of the scene photos: chat apps are unreliable with WebP.
      url: `${SITE_URL}/images/pathfinder/${type}.jpg`,
      width: 1200,
      height: 630,
      alt: name,
    },
  });
}

/** Where a shared Pathfinder result lands. */
export default async function SharedResultPage({ params }: Props) {
  const { locale, type } = await params;
  setRequestLocale(locale);
  const code = findCode(type);
  const t = await getTranslations({ locale, namespace: "pathfinder" });

  return (
    <main>
      <Scene photo={archetypePhotos[code]}>
        <div className="flex flex-col items-start gap-6">
          <h1 className="font-serif text-5xl tracking-tighter md:text-8xl">
            {t(`archetypes.${code}.name` as const)}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed md:text-xl">
            {t(`archetypes.${code}.blurb` as const)}
          </p>
          <p className="text-lg font-medium">{t("sharedPrompt")}</p>
          <Button
            variant="tertiary"
            className="h-12 px-8"
            render={<Link href="/pathfinder" />}
          >
            {t("sharedStart")}
          </Button>
        </div>
      </Scene>
    </main>
  );
}
