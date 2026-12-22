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
        "relative inline-flex items-center gap-1 rounded-full border border-border bg-background p-1 shadow-md",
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
        "relative z-10 inline-flex h-9 cursor-(--cursor-interactive) items-center justify-center rounded-full px-4 text-sm font-medium whitespace-nowrap text-foreground uppercase transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-checked:text-background",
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
        "pointer-events-none absolute top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) rounded-full bg-foreground transition-[top,left,width,height] duration-200 ease-out motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

export { SegmentedControl, SegmentedControlItem, SegmentedControlIndicator };
