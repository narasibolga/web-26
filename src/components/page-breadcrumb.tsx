import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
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
    <Breadcrumb
      aria-label={ariaLabel}
      className={cn("flex justify-center uppercase", className)}
    >
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/" />}>
            {homeLabel}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>{currentLabel}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
