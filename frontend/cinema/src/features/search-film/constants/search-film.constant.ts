export const SEARCH_FILM_DEBOUNCE_MS = 250;

export const SEARCH_FILM_TEXT = {
  label: "Найти фильм",
  placeholder: "Название фильма",
  clearLabel: "Очистить поиск",
  nothingFound: (query: string) => `По запросу «${query}» фильмов нет. Попробуйте другое название`,
} as const;
