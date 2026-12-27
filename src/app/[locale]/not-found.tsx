import { getLocale, getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

const CARDINALS_BY_LOCALE = {
  en: [
    { label: "N", x: 100, y: 32, size: 14, weight: 600 },
    { label: "S", x: 100, y: 176, size: 12, weight: 500 },
    { label: "W", x: 28, y: 105, size: 12, weight: 500 },
    { label: "E", x: 172, y: 105, size: 12, weight: 500 },
  ],
  id: [
    { label: "U", x: 100, y: 32, size: 14, weight: 600 },
    { label: "S", x: 100, y: 176, size: 12, weight: 500 },
    { label: "B", x: 28, y: 105, size: 12, weight: 500 },
    { label: "T", x: 172, y: 105, size: 12, weight: 500 },
  ],
} as const;

const RECOVERY_LINKS = [
  { key: "map", href: "/map" },
  { key: "tourism", href: "/tourism" },
  { key: "history", href: "/history" },
] as const;

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations("not-found");
  const cardinals =
    locale === "id" ? CARDINALS_BY_LOCALE.id : CARDINALS_BY_LOCALE.en;

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-3 bg-background px-4 text-center md:px-8">
      <div className="mb-4 text-primary/20">
        <svg
          width="160"
          height="160"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="compass-float"
          aria-hidden="true"
        >
          <g className="compass-ring origin-center">
            <circle
              cx="100"
              cy="100"
              r="88"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            {Array.from({ length: 12 }, (_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const inner = 78;
              const outer = i % 3 === 0 ? 68 : 74;
              return (
                <line
                  key={i}
                  x1={100 + Math.cos(angle) * inner}
                  y1={100 + Math.sin(angle) * inner}
                  x2={100 + Math.cos(angle) * outer}
                  y2={100 + Math.sin(angle) * outer}
                  stroke="currentColor"
                  strokeWidth={i % 3 === 0 ? 2.5 : 1.5}
                  strokeLinecap="round"
                />
              );
            })}
          </g>

          {cardinals.map(({ label, x, y, size, weight }) => (
            <text
              key={label}
              x={x}
              y={y}
              textAnchor="middle"
              fill="currentColor"
              fontSize={size}
              fontWeight={weight}
              letterSpacing="0.05em"
            >
              {label}
            </text>
          ))}

          <g className="compass-needle origin-center">
            <polygon
              points="100,38 108,100 100,108 92,100"
              fill="currentColor"
            />
            <polygon
              points="100,162 108,100 100,92 92,100"
              fill="currentColor"
              opacity="0.5"
            />
            <circle
              cx="100"
              cy="100"
              r="5"
              fill="var(--background)"
              stroke="currentColor"
              strokeWidth="2"
            />
          </g>
        </svg>
      </div>

      <h1 className="font-serif text-4xl leading-tight tracking-tight text-primary md:text-5xl">
        {t("heading")}
      </h1>

      <p className="max-w-md text-foreground/75">{t("description")}</p>

      <Button
        variant="default"
        size="lg"
        render={<Link href="/" />}
        className="mt-4 rounded-full px-8"
      >
        {t("backHome")}
      </Button>

      <nav
        aria-label={t("backHome")}
        className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium tracking-[0.12em] text-primary/75 uppercase"
      >
        {RECOVERY_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            {t(`links.${link.key}`)}
          </Link>
        ))}
      </nav>
    </main>
  );
}
