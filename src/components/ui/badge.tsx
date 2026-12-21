import {
  mergeProps,
  renderElement,
  type RenderProp,
} from "@ui-sdk/react/primitive";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type * as React from "react";

import { badgeVariants } from "@/components/ui/badge-variants";

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { render?: RenderProp }) {
  return renderElement(
    "span",
    mergeProps(
      { "data-slot": "badge", "data-variant": variant },
      { className: cn(badgeVariants({ variant }), className) },
      props,
    ),
    render,
  );
}

export { Badge };
