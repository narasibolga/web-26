"use client";

import * as SegmentedControlPrimitive from "@ui-sdk/react/segmented-control";
import { cn } from "cn";
import type * as React from "react";

function SegmentedControl<T extends string = string>({
  className,
  ...props
}: React.ComponentProps<typeof SegmentedControlPrimitive.SegmentedControl<T>>) {
  return (
    <SegmentedControlPrimitive.SegmentedControl
      className={cn(
        "relative inline-flex items-center gap-1 rounded-full border border-primary/20 bg-background p-1 shadow-sm",
        className,
      )}
      {...props}
    />
  );
}

function SegmentedControlItem({
  className,
  ...props
}: React.ComponentProps<
  typeof SegmentedControlPrimitive.SegmentedControlItem
>) {
  return (
    <SegmentedControlPrimitive.SegmentedControlItem
      className={cn(
        "relative z-10 inline-flex h-9 cursor-(--cursor-interactive) items-center justify-center rounded-full px-4 text-xs font-medium tracking-[0.12em] whitespace-nowrap text-primary uppercase transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 data-checked:text-primary-foreground",
        className,
      )}
      {...props}
    />
  );
}

function SegmentedControlIndicator({
  className,
  ...props
}: React.ComponentProps<
  typeof SegmentedControlPrimitive.SegmentedControlIndicator
>) {
  return (
    <SegmentedControlPrimitive.SegmentedControlIndicator
      className={cn(
        "pointer-events-none absolute top-0 left-0 h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) translate-x-(--segmented-control-indicator-left) translate-y-(--segmented-control-indicator-top) rounded-full bg-primary transition-[translate,width,height] duration-200 ease-out motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

export { SegmentedControl, SegmentedControlItem, SegmentedControlIndicator };
