import { Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { buildLocalePageMetadata } from "@/lib/metadata";
import {
  archetypeCodes,
  archetypePhotos,
  resolveScene,
} from "@/lib/pathfinder";
import { SITE_URL } from "@/lib/site";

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
  const scene = resolveScene(archetypePhotos[code]);

  return (
    <main>
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-foreground text-white">
        {scene && (
          <div className="absolute inset-x-0 top-0 -z-10 h-svh min-h-full">
            <Image
              src={scene.src}
              alt=""
              fill
              preload
              sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
              style={{ objectPosition: scene.focus }}
              className="pointer-events-none object-cover select-none"
            />
          </div>
        )}
        <div className="absolute inset-0 -z-8 bg-linear-to-t from-black/75 via-black/45 via-40% to-transparent to-75%" />
        <div className="absolute inset-x-0 top-0 -z-8 h-48 bg-linear-to-b from-black/55 to-transparent" />

        <div className="flex flex-1 flex-col justify-end gap-10 px-6 pt-28 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] md:px-12 md:pt-40 md:pb-10 lg:px-20">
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
          {scene && (
            <p className="flex items-center gap-1.5 text-sm text-white/80">
              <HugeiconsIcon
                icon={Location01Icon}
                size={16}
                aria-hidden="true"
              />
              {scene.name}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
