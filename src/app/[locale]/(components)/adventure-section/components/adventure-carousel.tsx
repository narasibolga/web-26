"use client";

import { cn } from "cn";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { AdventureCard, type AdventureCardProps } from "./adventure-card";

type AdventureCarouselProps = {
  items: Pick<
    AdventureCardProps,
    "title" | "imageSrc" | "imageAlt" | "category" | "href"
  >[];
  exploreLabel: string;
};

export function AdventureCarousel({
  items,
  exploreLabel,
}: AdventureCarouselProps) {
  return (
    <Carousel align="start" dragFree className="relative">
      <CarouselContent className="-me-4 md:-me-6">
        {items.map((item, i) => (
          <CarouselItem
            key={item.title}
            className={cn(
              "basis-[85%] pe-4 sm:basis-1/2 md:basis-[45%] md:pe-6 lg:basis-[32%] xl:basis-[28%] 2xl:basis-[26%]",
              i === 0 && "ms-4 md:ms-8",
              i === items.length - 1 && "me-4 md:me-8",
            )}
          >
            <AdventureCard
              title={item.title}
              imageSrc={item.imageSrc}
              imageAlt={item.imageAlt}
              category={item.category}
              href={item.href}
              exploreLabel={exploreLabel}
            />
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="mt-10 flex justify-center gap-4">
        <CarouselPrevious
          variant="outline"
          size="icon-lg"
          className="static inset-auto my-0 border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
        />
        <CarouselNext
          variant="outline"
          size="icon-lg"
          className="static inset-auto my-0 border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
        />
      </div>
    </Carousel>
  );
}
