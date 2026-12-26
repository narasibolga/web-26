import { serializeJsonLd } from "@/lib/metadata";

/**
 * Renders a JSON-LD `<script>` tag with `<` escaped to `\u003c`.
 * Only pass trusted, developer-authored structured data.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
