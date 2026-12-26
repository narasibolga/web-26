"use client";

import Image from "next/image";

import { useMediaQuery } from "@/hooks/use-media-query";

export function HeroVideo({ label }: { label: string }) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (reduceMotion) {
    return (
      <Image
        src="/images/port.webp"
        alt={label}
        fill
        preload
        sizes="100vw"
        className="pointer-events-none object-cover select-none"
      />
    );
  }

  return (
    <video
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
      poster="/images/port.webp"
      preload="metadata"
      className="pointer-events-none h-full w-full object-cover select-none"
    >
      <source src="/hero.mp4" type="video/mp4" />
    </video>
  );
}
