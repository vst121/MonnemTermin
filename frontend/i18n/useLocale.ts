"use client";

import { useEffect, useState } from "react";
import type { Locale } from "./dictionaries";

const STORAGE_KEY = "site_locale";

export function useLocale(defaultLocale: Locale = "de") {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") return defaultLocale;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "de" || saved === "en") return saved;
    return window.navigator.language.toLowerCase().startsWith("en") ? "en" : "de";
  });

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next;
  };

  return { locale, setLocale };
}