import { getTranslations, setRequestLocale } from "next-intl/server";

import { verifyLocale } from "@/lib/metadata";

import { Footer } from "../(components)/footer";
import { Navbar } from "../(components)/navbar";

type NavbarLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function NavbarLayout({
  children,
  params,
}: NavbarLayoutProps) {
  const { locale } = await params;
  const verified = verifyLocale(locale);
  setRequestLocale(verified);
  const t = await getTranslations({ locale: verified, namespace: "navbar" });

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-md"
      >
        {t("accessibility.skipToContent")}
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
