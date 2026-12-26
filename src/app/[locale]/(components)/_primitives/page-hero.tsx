import { cn } from "cn";
import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";

type PageHeroProps = {
  imageSrc: string;
  imageAlt: string;
  heading: string;
  scrimClassName?: string;
  containerClassName?: string;
  headingClassName?: string;
  children?: ReactNode;
};

export function PageHero({
  imageSrc,
  imageAlt,
  heading,
  scrimClassName = "from-black/70 via-black/20 to-black/40",
  containerClassName,
  headingClassName,
  children,
}: PageHeroProps) {
  return (
    <section className="relative">
      <Container
        className={cn(
          "flex min-h-[80svh] flex-col justify-end",
          containerClassName,
        )}
        render={<div />}
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            preload
            className="pointer-events-none h-full w-full object-cover select-none"
            sizes="100vw"
          />
          <div
            className={cn("absolute inset-0 bg-linear-to-t", scrimClassName)}
          />
        </div>

        <h1
          className={cn(
            "z-10 mt-auto text-center font-serif text-5xl tracking-tighter text-white text-shadow-2xs",
            headingClassName,
          )}
        >
          {heading}
        </h1>
        {children}
      </Container>
    </section>
  );
}
