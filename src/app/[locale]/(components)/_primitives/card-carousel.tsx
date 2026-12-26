"use client";

import { cn } from "cn";
import type { ComponentProps, ReactNode } from "react";

import type { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type CardCarouselProps = {
  items: { key: string; content: ReactNode }[];
  className?: string;
  edgeMarginClassName?: { first: string; last: string };
  controlsClassName?: string;
  controlVariant?: ComponentProps<typeof Button>["variant"];
  controlButtonClassName?: string;
  previousLabel?: string;
  nextLabel?: string;
};

export function CardCarousel({
  items,
  className,
  edgeMarginClassName = { first: "ms-4 md:ms-8", last: "me-4 md:me-8" },
  controlsClassName = "mt-10",
  controlVariant = "outline-foreground",
  controlButtonClassName,
  previousLabel,
  nextLabel,
}: CardCarouselProps) {
  return (
    <Carousel align="start" dragFree className={cn("relative", className)}>
      <CarouselContent className="-me-4 md:-me-6">
        {items.map((item, i) => (
          <CarouselItem
            key={item.key}
            className={cn(
              "basis-[85%] pe-4 sm:basis-1/2 md:basis-[45%] md:pe-6 lg:basis-[32%] xl:basis-[28%] 2xl:basis-[26%]",
              i === 0 && edgeMarginClassName.first,
              i === items.length - 1 && edgeMarginClassName.last,
            )}
          >
            {item.content}
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className={cn("flex justify-center gap-4", controlsClassName)}>
        <CarouselPrevious
          variant={controlVariant}
          size="icon-lg"
          label={previousLabel}
          className={cn("static inset-auto my-0", controlButtonClassName)}
        />
        <CarouselNext
          variant={controlVariant}
          size="icon-lg"
          label={nextLabel}
          className={cn("static inset-auto my-0", controlButtonClassName)}
        />
      </div>
    </Carousel>
  );
}
