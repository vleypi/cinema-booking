"use client";

import { joinClassNames } from "@luch/shared/lib";
import { Fragment, useEffect, useRef } from "react";
import { CONTAINER_CLASS_NAME } from "@/shared/ui";
import { ABOUT_TEXT } from "@/views/about/constants/about.constant";

interface IManifestWord {
  word: string;
  accent: boolean;
}

const MANIFEST_WORDS: readonly IManifestWord[] = ABOUT_TEXT.manifestSegments.flatMap(({ text, accent }) =>
  text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => ({ word, accent })),
);

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

export const ManifestSection = () => {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const paragraph = paragraphRef.current;
    if (!paragraph) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      for (const node of wordRefs.current) {
        node?.style.setProperty("--p", "1");
      }
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = paragraph.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const startY = viewportHeight * 0.85;
      const endY = viewportHeight * 0.74;
      const totalDistance = Math.max(1, startY - (endY - rect.height));
      const progress = clamp((startY - rect.top) / totalDistance);
      const totalWords = MANIFEST_WORDS.length;
      const scaled = progress * (totalWords + 2);

      for (let index = 0; index < totalWords; index++) {
        wordRefs.current[index]?.style.setProperty("--p", clamp(scaled - index).toFixed(3));
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section aria-label={ABOUT_TEXT.manifestLabel} className="px-gutter pt-[clamp(5rem,11vw,10rem)] pb-0">
      <div className={CONTAINER_CLASS_NAME}>
        <p
          ref={paragraphRef}
          className="max-w-[21ch] font-sans text-[clamp(1.75rem,4.6vw,4.4rem)] leading-[1.1] font-medium tracking-[-0.02em] text-paper"
        >
          {MANIFEST_WORDS.map(({ word, accent }, index) => (
            <Fragment key={`${word}-${index}`}>
              <span
                ref={(node) => {
                  wordRefs.current[index] = node;
                }}
                className={joinClassNames(
                  "inline-block will-change-[opacity,filter,transform] [filter:blur(calc((1-var(--p,1))*6px))] [opacity:calc(0.16+0.84*var(--p,1))] [transform:translateY(calc((1-var(--p,1))*0.12em))]",
                  accent && "text-warm",
                )}
              >
                {word}
              </span>
              {index < MANIFEST_WORDS.length - 1 && " "}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
};
