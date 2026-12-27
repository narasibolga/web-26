import { ExternalLinkIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { COPYRIGHT, INSTAGRAM_URL, NAV_LINKS } from "@/lib/site";

const pageLinks = [
  ...NAV_LINKS.slice(0, 5),
  { key: "tourism", href: "/tourism" },
  { key: "pathfinder", href: "/pathfinder" },
  { key: "gallery", href: "/gallery" },
] as const;

export async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer id="footer" className="bg-primary text-primary-foreground">
      <Container className="flex flex-col gap-16 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="flex h-fit flex-col gap-4 md:col-span-3">
            <div className="flex items-center gap-2">
              <Image
                src="/logo-white.svg"
                alt={t("logoLabel")}
                width={60}
                height={60}
              />
              <Image
                src="/images/kkn-logo.webp"
                alt={t("partnerLogoLabel")}
                width={52}
                height={60}
              />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-background/75">
              {t("about")}
            </p>
          </div>

          <nav aria-labelledby="footer-nav-heading" className="md:col-span-3">
            <h2
              id="footer-nav-heading"
              className="mb-6 text-sm font-semibold tracking-wider text-background/60 uppercase"
            >
              {t("headings.navigation")}
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 md:flex md:flex-col">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Button
                    variant="link"
                    size="xs"
                    className="h-auto w-fit p-0 text-sm tracking-wider text-background uppercase focus-visible:border-background focus-visible:ring-background/75"
                    render={<Link href={link.href} />}
                  >
                    {t(`links.${link.key}`)}
                  </Button>
                </li>
              ))}
            </ul>
          </nav>

          <address className="not-italic md:col-span-3">
            <h2 className="mb-6 text-sm font-semibold tracking-wider text-background/60 uppercase">
              {t("headings.contact")}
            </h2>
            <div className="flex flex-col gap-3 text-sm text-background">
              <p className="leading-relaxed whitespace-pre-line text-background/85">
                {t("contact.address")}
              </p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-background/85 underline-offset-4 transition-colors hover:text-background hover:underline"
              >
                @narasibolga
              </a>
              <a
                href="mailto:narasi.sibolga@gmail.com"
                className="w-fit text-background/85 underline-offset-4 transition-colors hover:text-background hover:underline"
              >
                narasi.sibolga@gmail.com
              </a>
            </div>
          </address>

          <a
            href="https://ugm.ac.id"
            target="_blank"
            rel="noopener noreferrer"
            className="group h-fit overflow-hidden rounded-xl border border-background/20 transition-colors hover:border-background md:col-span-3"
          >
            <div className="relative aspect-4/3 w-full overflow-hidden bg-background/10">
              <Image
                src="/images/ugm.webp"
                alt={t("partnerCard.label")}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-[scale] duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
              />
            </div>
            <div className="flex items-center justify-between border-t border-background/20 px-4 py-4 transition-colors group-hover:bg-background">
              <span className="text-sm font-medium tracking-wider text-background/85 uppercase group-hover:text-primary">
                {t("partnerCard.label")}
              </span>
              <HugeiconsIcon
                icon={ExternalLinkIcon}
                size={16}
                className="text-background/70 transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
            </div>
          </a>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-background/15 pt-8 md:flex-row md:items-center">
          <span className="text-xs tracking-wider text-background/65 uppercase">
            {COPYRIGHT}
          </span>
        </div>
      </Container>
    </footer>
  );
}
