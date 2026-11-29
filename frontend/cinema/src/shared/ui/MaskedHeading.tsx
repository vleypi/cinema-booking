"use client";

import { joinClassNames } from "@luch/shared/lib";
import { Fragment } from "react";
import { getWordDelayClassName, splitWords, useInView } from "@/shared/lib";

interface IMaskedHeadingProps {
  text: string;
  lines?: readonly string[];
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

export const MaskedHeading = ({ text, lines, as: Tag = "h2", id, className }: IMaskedHeadingProps) => {
  const { ref, isVisible } = useInView<HTMLHeadingElement>();
  const lineList = lines ?? [text];

  let runningIndex = 0;

  return (
    <Tag ref={ref} id={id} aria-label={text} data-visible={isVisible || undefined} className={joinClassNames("group", className)}>
      {lineList.map((line, lineIndex) => {
        const words = splitWords(line);

        return (
          <span key={`${line}-${lineIndex}`} aria-hidden className={lines ? "block" : undefined}>
            {words.map((word, wordIndex) => {
              const delayIndex = runningIndex++;

              return (
                <Fragment key={`${word}-${delayIndex}`}>
                  <span className="-mt-[0.14em] -mb-[0.04em] inline-block overflow-hidden pt-[0.14em] pb-[0.04em] align-top">
                    <span
                      className={joinClassNames(
                        "inline-block translate-y-[110%] transition-transform duration-850 ease-out-expo group-data-visible:translate-y-0 motion-reduce:translate-y-0",
                        getWordDelayClassName(delayIndex),
                      )}
                    >
                      {word}
                    </span>
                  </span>
                  {wordIndex < words.length - 1 && " "}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
};
