# NaraSibolga

Bilingual (English / Bahasa Indonesia) marketing site for Sibolga and Tapanuli Bay, North Sumatra. Built with Next.js 16 App Router, React 19, and UI SDK.

## Stack

- **Framework**: Next.js 16 (App Router, Proxy, RSC)
- **i18n**: `next-intl` v4 with locale-prefixed routes (`/en/...`, `/id/...`)
- **UI primitives**: UI SDK (`@ui-sdk/react`) via shadcn/ui (`ui-sdk-luma`) with `class-variance-authority` variants
- **Styling**: Tailwind CSS v4
- **Maps**: `maplibre-gl` + `react-map-gl`
- **Data fetching**: `@tanstack/react-query` for client-side, RSC for server-rendered pages
- **Content**: Markdown under `src/content/programs/`, parsed with `remark`
- **Package manager**: bun

## Project layout

```
src/
├── app/
│   ├── [locale]/                  locale-parametrized routes
│   │   ├── layout.tsx             root locale layout (fonts, providers, JSON-LD)
│   │   ├── (components)/           home-page section components + navbar/footer chrome
│   │   │   ├── _primitives/       Section + SectionHeading building blocks
│   │   │   ├── hero-section/      section folders follow a uniform pattern:
│   │   │   ├── experience-section/   index.tsx + co-located messages/{en,id}.json
│   │   │   └── ...
│   │   ├── (navbar)/              chrome-on routes (gallery, history, pathfinder, programs, activities)
│   │   └── (no-navbar)/map/       fullscreen map route (tourism + BMKG earthquake hazards)
│   └── api/bmkg/hazards/route.ts  public proxy of the BMKG earthquake feed
├── components/
│   ├── ui/                        shadcn-style primitives (button, badge, carousel, empty, ...)
│   ├── layout/container.tsx       shared layout container
│   └── providers.tsx              QueryClient + LazyMotion composition root
├── hooks/                         shared client hooks
├── i18n/
│   ├── routing.ts                 locale config + Locale type
│   ├── navigation.ts              Link/useRouter/usePathname + useTypedLocale
│   ├── search-params.ts           useUpdateSearchParams helper
│   └── request.ts                 server-side message loader (auto-discovers messages/ dirs)
└── lib/
    ├── bmkg.ts                    Earthquake type + BMKG XML parsers
    ├── datetime.ts                locale-aware date formatting presets
    ├── fonts.ts                   next/font configuration
    ├── gallery.ts                 gallery photo metadata
    ├── locations.ts               geo data + categories
    ├── metadata.ts                buildLocalePageMetadata helper + localeStaticParams
    ├── pathfinder/                pathfinder quiz + archetype scoring
    │   ├── scoring.ts             tallyScores / matchArchetype / rankLocations
    │   └── types.ts               Dimension, AnswerScores
    ├── programs.ts                markdown content pipeline (server-only)
    └── site.ts                    SITE_URL + OG locale map
```

## Conventions

- **Locale pages** use `buildLocalePageMetadata` + `localeStaticParams` from `@/lib/metadata` for the standard `generateMetadata`/`generateStaticParams` boilerplate.
- **Section components** follow `*-section/index.tsx` + co-located `messages/{en,id}.json`. Translation files are auto-discovered by `i18n/request.ts`.
- **Props typed with `Locale`** (from `@/i18n/routing`) instead of `string` for locale parameters.
- **Client hooks needing `useSearchParams`** import from `@/i18n/search-params` to keep `@/i18n/navigation` server-safe.

## Scripts

```bash
bun run dev       # dev server
bun run build     # production build
bun run start     # serve production build
bun run lint      # bun lint
bun run lint:fix  # bun lint --fix
bun run format    # bun fmt
bun run typecheck # bun check
bun test          # bun test runner
bun run doctor    # react-doctor
bun run jscpd     # copy-paste detector
bun run knip      # unused files/exports/deps
```
