"use client";

import { useEffect, useState } from "react";
import { SEARCH_FILM_DEBOUNCE_MS } from "@/features/search-film/constants/search-film.constant";

export const useFilmSearch = () => {
  const [query, setQueryState] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) return;

    const timer = window.setTimeout(() => setDebouncedQuery(trimmed), SEARCH_FILM_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [query]);

  const setQuery = (value: string) => {
    setQueryState(value);
    if (!value.trim()) setDebouncedQuery("");
  };

  return { query, debouncedQuery, setQuery };
};
