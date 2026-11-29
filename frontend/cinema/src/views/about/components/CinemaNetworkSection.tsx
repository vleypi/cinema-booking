"use client";

import { useRouter } from "next/navigation";
import { ROUTES, SECTION_IDS } from "@/shared/config";
import { Button, CONTAINER_CLASS_NAME, MaskedHeading, Reveal, SECTION_TITLE_CLASS_NAME } from "@/shared/ui";
import { useCurrentCinema } from "@/entities/cinema";
import { ABOUT_TEXT } from "@/views/about/constants/about.constant";

const TITLE_ID = "about-cinemas-title";

export const CinemaNetworkSection = () => {
  const router = useRouter();
  const { cinemas, isLoading, select } = useCurrentCinema();

  const handleOpenSchedule = (cinemaId: string) => {
    select(cinemaId);
    router.push(`${ROUTES.home}#${SECTION_IDS.schedule}`);
  };

  return (
    <section
      aria-labelledby={TITLE_ID}
      className="bg-linear-to-b from-ink via-ink-2 to-ink px-gutter pt-[clamp(5rem,11vw,10rem)] pb-0"
    >
      <div className={CONTAINER_CLASS_NAME}>
        <div className="mb-[clamp(2rem,3.5vw,3.25rem)]">
          <MaskedHeading id={TITLE_ID} text={ABOUT_TEXT.cinemasTitle} className={SECTION_TITLE_CLASS_NAME} />
        </div>

        {isLoading ? (
          <p className="text-paper/64">{ABOUT_TEXT.cinemasLoading}</p>
        ) : (
          <ul>
            {cinemas.map((item, index) => (
              <Reveal key={item.id} order={index}>
                <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 px-3 py-8 transition-colors duration-200 hover:bg-paper/4 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_9rem_11rem] lg:gap-x-6 lg:gap-y-0">
                  <span className="text-[1.2rem] font-medium tracking-[-0.01em] text-paper sm:text-[1.35rem]">{item.name}</span>

                  <p className="text-[0.92rem] text-paper/64 max-lg:col-start-1">{item.address}</p>

                  <span className="font-mono text-base font-medium text-paper tabular-nums max-lg:col-start-1">
                    {ABOUT_TEXT.cinemasHours(item.opensAt, item.closesAt)}
                  </span>

                  <div className="justify-self-end max-lg:col-start-2 max-lg:row-span-3 max-lg:row-start-1">
                    <Button variant="ghost" size="small" onClick={() => handleOpenSchedule(item.id)}>
                      {ABOUT_TEXT.cinemasOpenSchedule}
                    </Button>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
