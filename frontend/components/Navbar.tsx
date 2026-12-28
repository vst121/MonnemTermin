"use client";

import type { Locale } from "@/i18n/dictionaries";

interface NavbarProps {
  brand: string;
  servicesLabel: string;
  bookingLabel: string;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
}

export function Navbar({
  brand,
  servicesLabel,
  bookingLabel,
  locale,
  onChangeLocale,
}: NavbarProps) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        className="container"
        style={{
          minHeight: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <a
          href="#"
          style={{
            fontWeight: 600,
            textDecoration: "none",
            color: "var(--text)",
          }}
        >
          {brand}
        </a>

        <nav style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a
            href="#services"
            style={{
              textDecoration: "none",
              color: "var(--muted)",
              fontSize: 14,
            }}
          >
            {servicesLabel}
          </a>
          <a
            href="#booking"
            style={{
              textDecoration: "none",
              color: "var(--muted)",
              fontSize: 14,
            }}
          >
            {bookingLabel}
          </a>

          <div
            role="group"
            aria-label="Language switcher"
            style={{
              display: "inline-flex",
              border: "1px solid var(--border)",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            {(["de", "en"] as const).map((lang) => {
              const active = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onChangeLocale(lang)}
                  style={{
                    minHeight: 36,
                    padding: "0 10px",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: 12,
                    background: active ? "var(--accent)" : "var(--surface)",
                    color: active ? "#ffffff" : "var(--text)",
                  }}
                >
                  {lang.toUpperCase()}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}