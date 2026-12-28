"use client";

import { useEffect, useState } from "react";
import type { Locale } from "./dictionaries";

const STORAGE_KEY = "site_locale";

export function useLocale(defaultLocale: Locale = "de") {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "de" || saved === "en") {
      setLocaleState(saved);
      document.documentElement.lang = saved;
      return;
    }
    const browserLang = navigator.language.toLowerCase().startsWith("en")
      ? "en"
      : "de";
    setLocaleState(browserLang);
    document.documentElement.lang = browserLang;
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next;
  };

  return { locale, setLocale };
}