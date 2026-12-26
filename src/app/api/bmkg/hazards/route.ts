import { XMLParser } from "fast-xml-parser";

import {
  dedupeByDatetime,
  type RawGempa,
  toEarthquake,
  withinBounds,
} from "@/lib/bmkg";

export const revalidate = 300;

const FETCH_TIMEOUT_MS = 8000;

const FEEDS = [
  "https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.xml",
  "https://data.bmkg.go.id/DataMKG/TEWS/gempadirasakan.xml",
] as const;

const parser = new XMLParser({
  ignoreAttributes: false,
  parseTagValue: true,
  processEntities: false,
  isArray: (name) => name === "gempa",
});

async function fetchFeed(url: string): Promise<RawGempa[]> {
  const res = await fetch(url, {
    next: { revalidate },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const parsed = parser.parse(xml) as { Infogempa?: { gempa?: RawGempa[] } };
  return parsed.Infogempa?.gempa ?? [];
}

export async function GET() {
  const results = await Promise.allSettled(FEEDS.map(fetchFeed));
  const fulfilled = results.filter(
    (r): r is PromiseFulfilledResult<RawGempa[]> => r.status === "fulfilled",
  );
  const rejected = results.filter(
    (r): r is PromiseRejectedResult => r.status === "rejected",
  );

  if (rejected.length > 0) {
    console.error(
      `bmkg/hazards: ${rejected.length}/${FEEDS.length} feeds failed`,
      rejected.map((r) => String(r.reason)),
    );
  }

  if (fulfilled.length === 0) {
    return Response.json(
      { error: "upstream_unavailable" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }

  const raw = fulfilled.flatMap((r) => r.value);
  const events = dedupeByDatetime(
    raw.flatMap((g) => {
      const e = toEarthquake(g);
      return e && withinBounds(e.lat, e.lng) ? [e] : [];
    }),
  ).sort((a, b) => Date.parse(b.datetime) - Date.parse(a.datetime));

  return Response.json(
    { earthquakes: events },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    },
  );
}
