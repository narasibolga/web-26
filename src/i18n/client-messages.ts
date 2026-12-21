import type { AbstractIntlMessages } from "next-intl";
import { getMessages } from "next-intl/server";

import type { Locale } from "@/i18n/routing";

/**
 * Loads only the given namespaces, so client components receive the strings
 * they use instead of the whole site's messages in every page's HTML.
 */
export async function getClientMessages(
  locale: Locale,
  namespaces: readonly string[],
): Promise<AbstractIntlMessages> {
  const messages: AbstractIntlMessages = await getMessages({ locale });
  return Object.fromEntries(namespaces.map((ns) => [ns, messages[ns]]));
}
