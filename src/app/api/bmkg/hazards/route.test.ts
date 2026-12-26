import { afterEach, describe, expect, it } from "bun:test";

import { GET } from "./route";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function mockFetch(handler: (url: string) => Response) {
  globalThis.fetch = Object.assign(
    (input: string | URL | Request) => {
      const url =
        typeof input === "string"
          ? input
          : input instanceof URL
            ? input.href
            : input.url;
      return Promise.resolve(handler(url));
    },
    { preconnect: originalFetch.preconnect },
  );
}

function xmlResponse(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: { "Content-Type": "application/xml" },
  });
}

const SINGLE_GEMPA_XML = `<?xml version="1.0" encoding="utf-8"?>
<Infogempa>
  <gempa>
    <DateTime>2026-06-01T10:00:00+00:00</DateTime>
    <point><coordinates>1.74,98.78</coordinates></point>
    <Magnitude>5.4</Magnitude>
    <Kedalaman>20 km</Kedalaman>
    <Wilayah>Sibolga</Wilayah>
    <Potensi>Tidak berpotensi tsunami</Potensi>
  </gempa>
</Infogempa>`;

const FELT_XML = `<?xml version="1.0" encoding="utf-8"?>
<Infogempa>
  <gempa>
    <DateTime>2026-06-01T10:00:00+00:00</DateTime>
    <point><coordinates>1.74,98.78</coordinates></point>
    <Magnitude>5.4</Magnitude>
    <Kedalaman>20 km</Kedalaman>
    <Wilayah>Sibolga</Wilayah>
    <Dirasakan>III Sibolga</Dirasakan>
  </gempa>
  <gempa>
    <DateTime>2026-06-02T12:00:00+00:00</DateTime>
    <point><coordinates>2.10,98.90</coordinates></point>
    <Magnitude>4.8</Magnitude>
    <Kedalaman>15 km</Kedalaman>
    <Wilayah>Tapanuli Utara</Wilayah>
  </gempa>
  <gempa>
    <DateTime>2026-06-03T12:00:00+00:00</DateTime>
    <point><coordinates>-7.80,110.36</coordinates></point>
    <Magnitude>6.0</Magnitude>
    <Kedalaman>10 km</Kedalaman>
    <Wilayah>Yogyakarta (out of bounds)</Wilayah>
  </gempa>
</Infogempa>`;

describe("GET /api/bmkg/hazards", () => {
  it("parses single-element XML, merges duplicates, filters bounds, and sorts newest first", async () => {
    mockFetch((url) =>
      url.includes("gempaterkini")
        ? xmlResponse(SINGLE_GEMPA_XML)
        : xmlResponse(FELT_XML),
    );

    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toContain("s-maxage=300");

    const body = (await res.json()) as {
      earthquakes: {
        region: string;
        felt?: string;
        tsunamiPotential: boolean;
      }[];
    };
    expect(body.earthquakes).toHaveLength(2);
    expect(body.earthquakes[0].region).toBe("Tapanuli Utara");
    expect(body.earthquakes[1].region).toBe("Sibolga");
    expect(body.earthquakes[1].felt).toBe("III Sibolga");
    expect(body.earthquakes[1].tsunamiPotential).toBe(false);
  });

  it("returns 200 with partial data when one feed fails", async () => {
    mockFetch((url) =>
      url.includes("gempaterkini")
        ? xmlResponse(SINGLE_GEMPA_XML)
        : new Response("error", { status: 503 }),
    );

    const res = await GET();
    expect(res.status).toBe(200);
    const body = (await res.json()) as { earthquakes: { region: string }[] };
    expect(body.earthquakes).toHaveLength(1);
    expect(body.earthquakes[0].region).toBe("Sibolga");
  });

  it("returns 502 with Cache-Control: no-store when all feeds fail", async () => {
    mockFetch(() => new Response("down", { status: 503 }));

    const res = await GET();
    expect(res.status).toBe(502);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
  });
});
