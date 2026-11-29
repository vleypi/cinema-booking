"use client";

import { joinClassNames } from "@luch/shared/lib";
import Image from "next/image";
import { useEffect, useState } from "react";
import { CONTAINER_CLASS_NAME, MaskedHeading } from "@/shared/ui";
import { ABOUT_TEXT, GALLERY_SLIDE_DURATION_MS } from "@/views/about/constants/about.constant";

export const HallGalleryCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = ABOUT_TEXT.gallery.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, GALLERY_SLIDE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, total]);

  return (
    <section
      aria-label={ABOUT_TEXT.galleryLabel}
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ink px-gutter pt-nav pb-20"
    >
      <div aria-hidden className="absolute inset-0 -z-1 overflow-hidden">
        {ABOUT_TEXT.gallery.map((photo, index) => {
          const isActive = index === activeIndex;
          return (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              unoptimized
              priority
              className={joinClassNames(
                "object-cover transition-opacity duration-[1800ms] ease-in-out will-change-opacity [image-rendering:pixelated]",
                isActive ? "opacity-85" : "pointer-events-none opacity-0",
              )}
            />
          );
        })}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-ink/65 via-transparent to-ink/90" />
      </div>

      <div className={joinClassNames(CONTAINER_CLASS_NAME, "relative z-1 flex flex-col items-center text-center")}>
        <MaskedHeading
          as="h1"
          text={ABOUT_TEXT.title}
          lines={ABOUT_TEXT.titleLines}
          className="max-w-5xl font-display text-[clamp(2rem,5.2vw,4.4rem)] leading-[0.98] font-medium text-paper uppercase [text-shadow:0_4px_28px_rgb(6_6_6/0.9)]"
        />
      </div>
    </section>
  );
};
