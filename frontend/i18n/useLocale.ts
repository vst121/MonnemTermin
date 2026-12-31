"use client";

import { useEffect, useState } from "react";
import type { Locale } from "./dictionaries";

const STORAGE_KEY = "site_locale";

export function useLocale(defaultLocale: Locale = "de") {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const initialLocale =
        saved === "de" || saved === "en"
          ? saved
          : window.navigator.language.toLowerCase().startsWith("en")
            ? "en"
            : "de";
      setLocaleState(initialLocale);
      document.documentElement.lang = initialLocale;
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next;
  };

  return { locale, setLocale };
}