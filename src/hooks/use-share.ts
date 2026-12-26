import { useEffect, useRef, useState } from "react";

/** Opens the device's share sheet, or copies the link where there is none. */
export function useShare() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  function share(data: ShareData & { url: string }) {
    if (typeof navigator.share === "function") {
      // Rejects when the user dismisses the share sheet; nothing to do then.
      navigator.share(data).catch(() => {});
      return;
    }
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(data.url)
      .then(() => {
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  }

  return { share, copied };
}
