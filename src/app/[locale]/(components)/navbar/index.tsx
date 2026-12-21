"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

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

const menuLinks = [
  { key: "home", href: "/" },
  { key: "map", href: "/map" },
  { key: "atlas", href: "/atlas" },
  { key: "history", href: "/history" },
  { key: "programs", href: "/programs" },
  { key: "gallery", href: "/gallery" },
  { key: "tourism", href: "/tourism" },
] as const;

export const Navbar = () => {
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const t = useTranslations("navbar");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setHidden(latest > 100);
  });

  function switchLocale(nextLocale: Locale) {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <Dialog open={isMenuOpen} onOpenChange={setIsMenuOpen}>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 w-full bg-linear-to-b from-black/30 to-transparent px-6 pt-[calc(env(safe-area-inset-top)+1.5rem)] pb-6 md:px-12 md:pt-[calc(env(safe-area-inset-top)+4rem)] md:pb-16 lg:px-20">
        <div className="absolute inset-x-0 top-0 h-full mask-[linear-gradient(to_bottom,black_0%,transparent_100%)] backdrop-blur-xl [-webkit-mask-image:linear-gradient(to_bottom,black_0%,transparent_100%)]" />
        <div className="pointer-events-none relative z-1 flex w-full items-center justify-between">
          <Link href="/" className="pointer-events-auto flex items-center">
            <Image
              src="/logo-white.svg"
              alt={t("logoAlt")}
              width={40}
              height={40}
              priority
            />
            <m.div
              animate={{
                opacity: hidden ? 0 : 1,
                x: reducedMotion ? 0 : hidden ? -16 : 0,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: "easeOut" }
              }
              className="ml-3 flex items-center gap-3"
            >
              <span className="h-5 w-px bg-white/40" aria-hidden="true" />
              <Image
                src="/logo-text.svg"
                alt={t("brand")}
                width={160}
                height={29}
                priority
              />
            </m.div>
          </Link>

          <div className="pointer-events-auto flex items-center gap-6">
            <DialogTrigger
              render={<Button variant="transparent" aria-label={t("menu")} />}
            >
              <MenuIcon isOpen={isMenuOpen} />
              <span className="max-sm:hidden">{t("menu")}</span>
            </DialogTrigger>
            <Button
              variant="transparent"
              render={<Link href="/map" />}
              onClick={() => setIsMenuOpen(false)}
              className="max-sm:hidden"
            >
              {t("links.map")}
            </Button>
            <Button
              variant="tertiary"
              className="px-6 max-sm:hidden"
              render={<Link href="/pathfinder" />}
              onClick={() => setIsMenuOpen(false)}
            >
              {t("pathfinder")}
            </Button>
          </div>
        </div>
      </header>

      {/* animate-in/animate-out uses CSS keyframes, not transition-all */}
      {/* react-doctor-disable-next-line react-doctor/no-transition-all */}
      <DialogContent
        fullscreen
        showCloseButton={false}
        className="items-center justify-center overflow-hidden bg-primary px-6 pb-[calc(env(safe-area-inset-bottom)+2rem)] text-background duration-250 ease-out sm:pt-32 data-open:animate-in data-open:fade-in-0 data-open:slide-in-from-top data-closed:animate-out data-closed:duration-200 data-closed:ease-in data-closed:fade-out-0 data-closed:fill-mode-forwards data-closed:slide-out-to-top"
      >
        <DialogTitle className="sr-only">{t("menu")}</DialogTitle>

        <div className="absolute inset-x-0 top-0 flex w-full items-center justify-between px-6 pt-[calc(env(safe-area-inset-top)+1.5rem)] pb-6 md:px-12 md:pt-[calc(env(safe-area-inset-top)+4rem)] md:pb-16 lg:px-20">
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
            <span className="max-sm:hidden">{t("menu")}</span>
          </DialogClose>
        </div>

        <SegmentedControl
          value={locale}
          onValueChange={(value) => switchLocale(value as Locale)}
          aria-label={t("accessibility.language")}
          className="border-background/25 bg-transparent shadow-none"
        >
          <SegmentedControlIndicator className="bg-background" />
          {routing.locales.map((loc) => (
            <SegmentedControlItem
              key={loc}
              value={loc}
              className="h-8 px-4 text-xs tracking-widest text-background/70 data-checked:text-primary"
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
          {menuLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="font-serif text-4xl text-background transition-opacity group-hover:opacity-50 hover:opacity-100 md:text-5xl"
            >
              {t(`links.${link.key}`)}
            </Link>
          ))}
        </nav>

        <Button
          variant="secondary"
          className="mt-12 rounded-full border-0 px-6 text-sm font-medium tracking-wide"
          render={
            <Link href="/pathfinder" onClick={() => setIsMenuOpen(false)} />
          }
        >
          {t("pathfinder")}
        </Button>

        <Container className="hidden gap-4 py-0 md:mt-auto md:flex md:w-full md:flex-col md:items-center">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs tracking-[0.2em] text-background/70 uppercase">
              © 2026 KKN PPM UGM NaraSibolga
            </span>

            <p className="font-serif text-xl font-extralight text-background/70 italic">
              Locally Rooted, Globally Respected
            </p>
          </div>
        </Container>
      </DialogContent>
    </Dialog>
  );
};

const MenuIcon = ({ isOpen }: { isOpen: boolean }) => {
  const reducedMotion = useReducedMotion();
  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: "easeOut" as const };

  return (
    <m.svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <m.path
        animate={{ d: isOpen ? "M5 5 L19 19" : "M2 7 L10 7" }}
        transition={transition}
      />
      <m.path
        initial={{ opacity: 1 }}
        animate={{
          d: isOpen ? "M12 12 L12 12" : "M2 12 L16 12",
          opacity: isOpen ? 0 : 1,
        }}
        transition={transition}
      />
      <m.path
        animate={{ d: isOpen ? "M19 5 L5 19" : "M2 17 L22 17" }}
        transition={transition}
      />
    </m.svg>
  );
};
