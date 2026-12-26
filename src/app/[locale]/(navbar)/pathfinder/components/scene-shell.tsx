import { Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import type { ReactNode } from "react";

type SceneShellProps = {
  background: ReactNode;
  placeName?: string;
  className?: string;
  children?: ReactNode;
};

export function SceneShell({
  background,
  placeName,
  className,
  children,
}: SceneShellProps) {
  return (
    <section
      className={cn(
        "relative isolate flex min-h-svh flex-col overflow-hidden bg-foreground text-white",
        className,
      )}
    >
      {/* Sized to the screen, not the section, so a photo keeps its crop when
          the section gets shorter for the result. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-svh min-h-full">
        {background}
      </div>
      <div className="absolute inset-0 -z-8 bg-linear-to-t from-black/75 via-black/45 via-40% to-transparent to-75%" />
      {/* Keeps the white navbar readable over bright skies. */}
      <div className="absolute inset-x-0 top-0 -z-8 h-48 bg-linear-to-b from-black/55 to-transparent" />

      {/* Same side padding as the navbar, so both share their edges. */}
      <div className="flex flex-1 flex-col justify-end gap-10 px-6 pt-28 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] md:px-12 md:pt-40 md:pb-10 lg:px-20">
        {children}
        {placeName && (
          <p className="flex items-center gap-1.5 text-sm text-white/80">
            <HugeiconsIcon icon={Location01Icon} size={16} aria-hidden="true" />
            {placeName}
          </p>
        )}
      </div>
    </section>
  );
}
