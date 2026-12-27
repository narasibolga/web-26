"use client";

import * as MenuPrimitive from "@ui-sdk/react/menu";
import { cn } from "cn";
import type * as React from "react";

function Menu(props: React.ComponentProps<typeof MenuPrimitive.Menu>) {
  return <MenuPrimitive.Menu {...props} />;
}

function MenuTrigger(
  props: React.ComponentProps<typeof MenuPrimitive.MenuTrigger>,
) {
  return <MenuPrimitive.MenuTrigger {...props} />;
}

function MenuContent({
  className,
  sideOffset = 8,
  collisionPadding = 16,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.MenuContent>) {
  return (
    <MenuPrimitive.MenuContent
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={cn(
        "z-50 flex max-h-(--available-height) min-w-56 origin-(--transform-origin) flex-col overflow-y-auto rounded-2xl border border-primary/15 bg-background p-1.5 text-sm text-foreground shadow-lg transition-[opacity,scale] duration-150 ease-out outline-none data-ending-style:pointer-events-none data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-100 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-opacity",
        className,
      )}
      {...props}
    />
  );
}

const menuItemClassName =
  "flex min-h-10 cursor-(--cursor-interactive) items-center gap-2.5 rounded-xl px-2.5 outline-none select-none data-disabled:opacity-50 data-highlighted:bg-surface-tint [&_svg]:shrink-0";

function MenuItem({
  className,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.MenuItem>) {
  return (
    <MenuPrimitive.MenuItem
      className={cn(menuItemClassName, className)}
      {...props}
    />
  );
}

function MenuCheckboxItem({
  className,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.MenuCheckboxItem>) {
  return (
    <MenuPrimitive.MenuCheckboxItem
      className={cn(menuItemClassName, className)}
      {...props}
    />
  );
}

function MenuItemIcon(
  props: React.ComponentProps<typeof MenuPrimitive.MenuItemIcon>,
) {
  return <MenuPrimitive.MenuItemIcon {...props} />;
}

function MenuItemIndicator({
  className,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.MenuItemIndicator>) {
  return (
    <MenuPrimitive.MenuItemIndicator
      className={cn("ml-auto flex size-4 items-center", className)}
      {...props}
    />
  );
}

function MenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.MenuSeparator>) {
  return (
    <MenuPrimitive.MenuSeparator
      className={cn("-mx-1.5 my-1.5 h-px bg-primary/15", className)}
      {...props}
    />
  );
}

export {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuItemIndicator,
  MenuSeparator,
  MenuTrigger,
};
