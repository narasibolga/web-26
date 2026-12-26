import { describe, expect, it } from "bun:test";

import {
  buildBreadcrumbJsonLd,
  buildLocalePageMetadata,
  serializeJsonLd,
  verifyLocale,
} from "./metadata";

describe("serializeJsonLd", () => {
  it("escapes < to prevent </script> breakout", () => {
    const out = serializeJsonLd({ text: "</script><img src=x>" });
    expect(out).not.toContain("<");
    expect(out).toContain("\\u003c/script>");
  });
});

describe("buildLocalePageMetadata", () => {
  it("sets canonical, hreflang with x-default, brand siteName, and localized OG image alt", () => {
    const meta = buildLocalePageMetadata({
      locale: "id",
      title: "Peta",
      description: "Deskripsi peta",
      segment: "map",
    });
    expect(meta.alternates?.canonical).toBe("https://narasibolga.com/id/map");
    expect(meta.alternates?.languages).toEqual({
      en: "https://narasibolga.com/en/map",
      id: "https://narasibolga.com/id/map",
      "x-default": "https://narasibolga.com/id/map",
    });
    expect(meta.openGraph?.siteName).toBe("NaraSibolga");
    const images = meta.openGraph?.images as { alt: string }[];
    expect(images[0].alt).toContain("Sumatera Utara");
  });

  it("falls back to default locale for unknown locales", () => {
    expect(verifyLocale("fr")).toBe("id");
    const meta = buildLocalePageMetadata({
      locale: "fr",
      title: "Home",
      description: "Desc",
    });
    expect(meta.alternates?.canonical).toBe("https://narasibolga.com/id");
  });
});

describe("buildBreadcrumbJsonLd", () => {
  it("builds a two-item BreadcrumbList schema", () => {
    const schema = buildBreadcrumbJsonLd({
      locale: "en",
      segment: "atlas",
      homeLabel: "Home",
      currentLabel: "Atlas",
    });
    expect(schema["@type"]).toBe("BreadcrumbList");
    expect(schema.itemListElement).toHaveLength(2);
    expect(schema.itemListElement[1].item).toBe(
      "https://narasibolga.com/en/atlas",
    );
  });
});
