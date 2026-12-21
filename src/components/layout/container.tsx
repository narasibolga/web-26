import {
  mergeProps,
  renderElement,
  type RenderProp,
} from "@ui-sdk/react/primitive";
import { cn } from "cn";
import type * as React from "react";

export const Container = ({
  className,
  render,
  children,
  ...props
}: React.ComponentProps<"section"> & { render?: RenderProp }) =>
  renderElement(
    "div",
    mergeProps(
      {
        className: cn(
          "mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-20 md:px-8",
          className,
        ),
        children,
      },
      props,
    ),
    render,
  );
