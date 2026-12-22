import { useState } from "react";

/** Opens the device's share sheet, or copies the link where there is none. */
export function useShare() {
  const [copied, setCopied] = useState(false);

  function share(data: ShareData & { url: string }) {
    if (typeof navigator.share === "function") {
      // Rejects when the user dismisses the share sheet; nothing to do then.
      navigator.share(data).catch(() => {});
      return;
    }
    void navigator.clipboard.writeText(data.url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return { share, copied };
}
