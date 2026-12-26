export const SITE_NAME = "NaraSibolga";
export const SITE_URL = "https://narasibolga.com";
export const INSTAGRAM_URL = "https://www.instagram.com/narasibolga";
export const COPYRIGHT = "© 2026 KKN PPM UGM NaraSibolga";

export const NAV_LINKS = [
  { key: "home", href: "/" },
  { key: "map", href: "/map" },
  { key: "atlas", href: "/atlas" },
  { key: "history", href: "/history" },
  { key: "programs", href: "/programs" },
  { key: "gallery", href: "/gallery" },
  { key: "tourism", href: "/tourism" },
] as const;

export const OG_LOCALE_MAP: Record<string, string> = {
  en: "en_US",
  id: "id_ID",
};
