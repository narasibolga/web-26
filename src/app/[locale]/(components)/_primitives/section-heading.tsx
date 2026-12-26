import { cn } from "cn";
import type { ComponentProps } from "react";

export const SectionHeading = ({
  className,
  children,
  ...props
}: ComponentProps<"h2">) => (
  <h2
    className={cn("font-serif text-3xl sm:text-4xl md:text-5xl", className)}
    {...props}
  >
    {children}
  </h2>
);
