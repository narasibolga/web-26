"use client";

import { cn } from "cn";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@/components/ui/segmented-control";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { COPYRIGHT, NAV_LINKS } from "@/lib/site";

export const Navbar = () => {
  const [hidden, setHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const t = useTranslations("navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function switchLocale(nextLocale: Locale) {
    if (nextLocale === locale) return;
    const search = window.location.search;
    router.replace(search ? `${pathname}${search}` : pathname, {
      locale: nextLocale,
    });
  }

  const nextLocale: Locale = locale === "en" ? "id" : "en";

  return (
    <Dialog open={isMenuOpen} onOpenChange={setIsMenuOpen}>
      <header
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-50 w-full px-6 pt-[calc(env(safe-area-inset-top)+1.25rem)] pb-5 transition-[padding,background-color,box-shadow] duration-300 ease-out motion-reduce:transition-none md:px-12 lg:px-20",
          hidden
            ? "pointer-events-auto bg-primary/95 shadow-sm backdrop-blur-md md:pt-[calc(env(safe-area-inset-top)+1.25rem)] md:pb-5"
            : "md:pt-[calc(env(safe-area-inset-top)+2.5rem)] md:pb-10",
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-full bg-linear-to-b from-black/35 to-transparent mask-[linear-gradient(to_bottom,black_0%,transparent_100%)] backdrop-blur-xl transition-opacity duration-300 ease-out [-webkit-mask-image:linear-gradient(to_bottom,black_0%,transparent_100%)] motion-reduce:transition-none",
            hidden ? "opacity-0" : "opacity-100",
          )}
        />
        <div className="pointer-events-none relative z-1 flex w-full items-center justify-between">
          <Link href="/" className="pointer-events-auto flex items-center">
            <Image
              src="/logo-white.svg"
              alt={t("brand")}
              width={40}
              height={40}
            />
            <div
              aria-hidden="true"
              className="ml-3 flex items-center gap-3 max-lg:hidden"
            >
              <span className="h-5 w-px bg-white/40" />
              <Image src="/logo-text.svg" alt="" width={160} height={29} />
            </div>
          </Link>

          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 lg:gap-4">
            <Button
              variant="transparent"
              size="sm"
              aria-label={t("accessibility.switchLanguage")}
              onClick={() => switchLocale(nextLocale)}
              className="rounded-full border border-white/25 px-3 text-xs tracking-wider text-white/90 hover:bg-white/10"
            >
              {nextLocale.toUpperCase()}
            </Button>
            <DialogTrigger
              render={
                <Button
                  variant="transparent"
                  aria-label={t("menu")}
                  className="px-2.5"
                />
              }
            >
              <MenuIcon isOpen={isMenuOpen} />
              <span className="max-sm:hidden">{t("menu")}</span>
            </DialogTrigger>
            <Button
              variant="transparent"
              render={
                <Link
                  href="/map"
                  aria-current={pathname === "/map" ? "page" : undefined}
                />
              }
              onClick={() => setIsMenuOpen(false)}
              className="px-2.5 underline-offset-8 aria-[current=page]:underline max-sm:hidden"
            >
              {t("links.map")}
            </Button>
            <Button
              variant="tertiary"
              className="px-6 max-sm:hidden"
              render={
                <Link
                  href="/pathfinder"
                  aria-current={
                    pathname.startsWith("/pathfinder") ? "page" : undefined
                  }
                />
              }
              onClick={() => setIsMenuOpen(false)}
            >
              {t("pathfinder")}
            </Button>
          </div>
        </div>
      </header>

      <DialogContent
        fullscreen
        showCloseButton={false}
        className="items-center justify-center overflow-y-auto bg-primary px-6 pt-24 pb-[calc(env(safe-area-inset-bottom)+2rem)] text-background transition-[opacity,translate] duration-400 ease-drawer data-ending-style:-translate-y-full data-ending-style:duration-250 data-starting-style:-translate-y-full motion-reduce:transition-opacity sm:pt-32"
      >
        <DialogTitle className="sr-only">{t("menu")}</DialogTitle>

        <div className="absolute inset-x-0 top-0 flex w-full items-center justify-between px-6 pt-[calc(env(safe-area-inset-top)+1.25rem)] pb-5 md:px-12 md:pt-[calc(env(safe-area-inset-top)+2.5rem)] md:pb-10 lg:px-20">
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center"
          >
            <Image
              src="/logo-white.svg"
              alt={t("logoAlt")}
              width={40}
              height={40}
            />
          </Link>
          <DialogClose
            render={
              <Button
                variant="transparent"
                aria-label={t("accessibility.closeMenu")}
              />
            }
          >
            <MenuIcon isOpen />
            <span aria-hidden="true" className="max-sm:hidden">
              {t("close")}
            </span>
          </DialogClose>
        </div>

        <SegmentedControl
          value={locale}
          onValueChange={(value) => value && switchLocale(value)}
          aria-label={t("accessibility.language")}
          className="border-background/25 bg-transparent shadow-none"
        >
          <SegmentedControlIndicator className="bg-background" />
          {routing.locales.map((loc) => (
            <SegmentedControlItem
              key={loc}
              value={loc}
              className="h-8 px-4 text-xs tracking-widest text-background/75 focus-visible:ring-background data-checked:text-primary"
            >
              {loc === "en"
                ? t("languages.english")
                : t("languages.indonesian")}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>

        <nav
          aria-label={t("menu")}
          className="group mt-10 flex max-w-lg flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={() => setIsMenuOpen(false)}
              className="font-serif text-4xl text-background decoration-1 underline-offset-8 transition-opacity group-hover:opacity-50 hover:opacity-100 aria-[current=page]:underline md:text-5xl"
            >
              {t(`links.${link.key}`)}
            </Link>
          ))}
        </nav>

        <Button
          variant="secondary"
          className="mt-12 border-0 px-6"
          render={
            <Link href="/pathfinder" onClick={() => setIsMenuOpen(false)} />
          }
        >
          {t("pathfinder")}
        </Button>

        <Container className="hidden gap-4 py-0 md:mt-auto md:flex md:w-full md:flex-col md:items-center">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs tracking-[0.2em] text-background/70 uppercase">
              {COPYRIGHT}
            </span>

            <p
              lang="en"
              className="font-serif text-xl font-extralight text-background/70 italic"
            >
              Locally Rooted, Globally Respected
            </p>
          </div>
        </Container>
      </DialogContent>
    </Dialog>
  );
};

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line
        x1="4"
        y1="7"
        x2="20"
        y2="7"
        className={cn(
          "origin-center transition-transform duration-200 ease-out [transform-box:fill-box] motion-reduce:transition-none",
          isOpen && "translate-y-[5px] rotate-45",
        )}
      />
      <line
        x1="4"
        y1="12"
        x2="16"
        y2="12"
        className={cn(
          "transition-opacity duration-200 ease-out motion-reduce:transition-none",
          isOpen ? "opacity-0" : "opacity-100",
        )}
      />
      <line
        x1="4"
        y1="17"
        x2="20"
        y2="17"
        className={cn(
          "origin-center transition-transform duration-200 ease-out [transform-box:fill-box] motion-reduce:transition-none",
          isOpen && "-translate-y-[5px] -rotate-45",
        )}
      />
    </svg>
  );
}
