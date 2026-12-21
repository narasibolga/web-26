"use client";

import { cn } from "cn";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type GalleryImage = {
  src: string;
  alt: string;
};

export function GalleryCarousel({ images }: { images: GalleryImage[] }) {
  return (
    <Carousel align="start" dragFree className="mt-8 w-full">
      <CarouselContent className="-me-4 md:-me-6">
        {images.map((image, index) => (
          <CarouselItem
            key={image.src}
            className={cn(
              "basis-[85%] pe-4 sm:basis-1/2 md:basis-[45%] md:pe-6 lg:basis-[32%] xl:basis-[28%] 2xl:basis-[26%]",
              index === 0 && "ms-4 md:ms-8",
              index === images.length - 1 && "me-4 md:me-8",
            )}
          >
            <article className="relative aspect-3/2 overflow-hidden rounded-2xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 768px) 50vw, (max-width: 1024px) 45vw, 28vw"
                className="object-cover transition-transform duration-500 ease-out hover:scale-105 motion-reduce:transition-none"
              />
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="mt-10 flex justify-center gap-4">
        <CarouselPrevious
          variant="outline-foreground"
          size="icon-lg"
          className="static inset-auto my-0 bg-transparent hover:bg-foreground/10"
        />
        <CarouselNext
          variant="outline-foreground"
          size="icon-lg"
          className="static inset-auto my-0 bg-transparent hover:bg-foreground/10"
        />
      </div>
    </Carousel>
  );
}
