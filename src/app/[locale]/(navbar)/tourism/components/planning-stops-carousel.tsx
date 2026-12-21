"use client";

import { ExternalLinkIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type PlanningStop = {
  name: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
};

type PlanningStopsCarouselProps = {
  stops: PlanningStop[];
  openMapLabel: string;
};

export function PlanningStopsCarousel({
  stops,
  openMapLabel,
}: PlanningStopsCarouselProps) {
  return (
    <Carousel align="start" dragFree className="mt-8 w-full sm:mt-10">
      <CarouselContent className="-me-4 md:-me-6">
        {stops.map((stop, index) => (
          <CarouselItem
            key={stop.href}
            className={cn(
              "basis-[85%] pe-4 sm:basis-1/2 md:basis-[45%] md:pe-6 lg:basis-[32%] xl:basis-[28%] 2xl:basis-[26%]",
              index === 0 && "ms-2 sm:ms-4 md:ms-8",
              index === stops.length - 1 && "me-2 sm:me-4 md:me-8",
            )}
          >
            <article className="group relative h-80 overflow-hidden rounded-2xl md:h-104">
              <Image
                src={stop.imageSrc}
                alt={stop.imageAlt}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 768px) 50vw, (max-width: 1024px) 45vw, 28vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-5 p-6">
                <h4 className="font-serif text-2xl text-white">{stop.name}</h4>
                <Button
                  variant="tertiary"
                  className="w-full"
                  render={
                    <Link
                      href={stop.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${openMapLabel}: ${stop.name}`}
                    />
                  }
                >
                  {openMapLabel}
                  <HugeiconsIcon
                    icon={ExternalLinkIcon}
                    data-icon="inline-end"
                  />
                </Button>
              </div>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="mt-8 flex justify-center gap-4 sm:mt-10">
        <CarouselPrevious
          variant="outline-foreground"
          size="icon-lg"
          className="static inset-auto my-0"
        />
        <CarouselNext
          variant="outline-foreground"
          size="icon-lg"
          className="static inset-auto my-0"
        />
      </div>
    </Carousel>
  );
}
