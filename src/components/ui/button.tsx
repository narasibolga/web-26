import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { cn } from "cn";
import type * as React from "react";

import { type ButtonVariants, buttonVariants } from "./button-variants";

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof ButtonPrimitive> & ButtonVariants) {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button };
