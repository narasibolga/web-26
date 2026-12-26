import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import { archetypeCodes } from "@/lib/pathfinder";
import { SITE_URL } from "@/lib/site";

const ROUTES = [
  "",
  "pathfinder",
  ...archetypeCodes.map((code) => `pathfinder/${code.toLowerCase()}`),
  "history",
  "map",
  "atlas",
  "gallery",
  "tourism",
  "programs",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const canonicalLocale = routing.defaultLocale;

  return ROUTES.map((route) => {
    const path = route === "" ? "" : `/${route}`;
    const url = `${SITE_URL}/${canonicalLocale}${path}`;

    return {
      url,
      lastModified: new Date(),
      changeFrequency: route === "" ? "monthly" : "yearly",
      priority: route === "" ? 1 : 0.8,
      alternates: {
        languages: {
          ...Object.fromEntries(
            routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`]),
          ),
          "x-default": url,
        },
      },
    };
  });
}
