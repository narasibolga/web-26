import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";

import { Link } from "@/i18n/navigation";

type PageBreadcrumbProps = {
  ariaLabel: string;
  homeLabel: string;
  currentLabel: string;
  className?: string;
};

export function PageBreadcrumb({
  ariaLabel,
  homeLabel,
  currentLabel,
  className,
}: PageBreadcrumbProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className={cn("flex justify-center uppercase", className)}
    >
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-[0.12em] wrap-break-word text-primary/75 sm:gap-2.5">
        <li className="inline-flex items-center gap-1.5">
          <Link
            href="/"
            className="cursor-(--cursor-interactive) transition-colors hover:text-primary"
          >
            {homeLabel}
          </Link>
        </li>
        <li role="presentation" aria-hidden="true" className="[&>svg]:size-3.5">
          <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
        </li>
        <li className="inline-flex items-center gap-1.5">
          <span aria-current="page" className="text-primary">
            {currentLabel}
          </span>
        </li>
      </ol>
    </nav>
  );
}
