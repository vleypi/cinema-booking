"use client";

"use client";

import { Icon } from "@luch/shared/ui";
import { SEARCH_FILM_TEXT } from "@/features/search-film/constants/search-film.constant";

interface IFilmSearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export const FilmSearchField = ({ value, onChange }: IFilmSearchFieldProps) => (
  <div className="relative w-full sm:w-80">
    <label className="block">
      <span className="sr-only">{SEARCH_FILM_TEXT.label}</span>
      <Icon name="search" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-paper/38" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={SEARCH_FILM_TEXT.placeholder}
        className="min-h-10.5 w-full rounded-full border border-paper/13 bg-transparent pr-10 pl-10 text-[0.95rem] text-paper transition-colors placeholder:text-paper/38 hover:border-paper/28 focus:border-paper focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
    </label>
    {value && (
      <button
        type="button"
        onClick={() => onChange("")}
        aria-label={SEARCH_FILM_TEXT.clearLabel}
        className="absolute top-1/2 right-2.5 grid size-6 -translate-y-1/2 place-items-center rounded-full text-paper/48 transition-colors hover:bg-paper/10 hover:text-paper"
      >
        <Icon name="close" className="size-3.5" />
      </button>
    )}
  </div>
);
