"use client";

import { dictionaries } from "@/i18n/dictionaries";
import { useLocale } from "@/i18n/useLocale";
import { Navbar } from "./Navbar";

type CatalogItem = {
  id: string;
  title: { de: string; en: string };
  durationMin: number;
  priceMin: number;
  priceMax: number;
  requiresPatchTest: boolean;
};

export function LandingPage({
  catalog,
  openSlots,
}: {
  catalog: CatalogItem[];
  openSlots: string[];
}) {
  const { locale, setLocale } = useLocale("de");
  const t = dictionaries[locale];
  const formatDate = (slot: string) =>
    new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Berlin",
    }).format(new Date(slot));

  return (
    <>
      <Navbar
        brand={t.brand}
        servicesLabel={t.nav.services}
        bookingLabel={t.nav.booking}
        locale={locale}
        onChangeLocale={setLocale}
      />

      <main className="container" style={{ padding: "48px 20px 72px" }}>
        <section style={{ maxWidth: 680, marginBottom: 56 }}>
          <span
            style={{
              display: "inline-block",
              padding: "4px 10px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 500,
              background: "#e2e8f0",
              marginBottom: 16,
            }}
          >
            {t.hero.badge}
          </span>
          <h1
            style={{
              fontSize: "clamp(1.85rem, 4vw, 2.75rem)",
              lineHeight: 1.15,
              fontWeight: 600,
              margin: "0 0 16px",
            }}
          >
            {t.hero.title}
          </h1>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.65,
              color: "var(--muted)",
              margin: "0 0 24px",
            }}
          >
            {t.hero.subtitle}
          </p>
          <a
            href="#services"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 44,
              padding: "0 20px",
              borderRadius: 10,
              background: "var(--accent)",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            {t.hero.cta}
          </a>
        </section>

        <section id="services" style={{ marginBottom: 56 }}>
          <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 20 }}>
            {t.services.title}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 16,
            }}
          >
            {catalog.map((item) => (
              <article
                key={item.id}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 20,
                }}
              >
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 8px" }}>
                  {item.title[locale]}
                </h3>
                {item.requiresPatchTest && (
                  <span
                    style={{
                      display: "inline-block",
                      marginBottom: 10,
                      padding: "3px 8px",
                      borderRadius: 999,
                      background: "#fef3c7",
                      color: "#92400e",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {locale === "de" ? "Patch-Test" : "Patch Test"}
                  </span>
                )}
                <p style={{ margin: "0 0 6px", color: "var(--muted)", fontSize: 14 }}>
                  {item.durationMin} min · EUR {item.priceMin}-{item.priceMax}
                </p>
                <a
                  href="#booking"
                  style={{ color: "var(--accent)", fontSize: 14, fontWeight: 600 }}
                  aria-label={`${locale === "de" ? "Auswählen" : "Select"} ${item.title[locale]}`}
                >
                  {locale === "de" ? "Auswählen" : "Select"}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="booking"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: 14,
            padding: 24,
          }}
        >
          <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 8px" }}>
            {t.bookingTeaser.title}
          </h2>
          <p style={{ margin: "0 0 12px", color: "var(--muted)" }}>
            {t.bookingTeaser.desc}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {openSlots.map((slot) => (
              <button
                type="button"
                key={slot}
                style={{
                  minHeight: 40,
                  borderRadius: 8,
                  border: "1px solid var(--border)",
                  background: "#ffffff",
                  padding: "8px 12px",
                }}
              >
                {formatDate(slot)}
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "20px 0",
          fontSize: 13,
          color: "var(--muted)",
        }}
      >
        <div className="container">{t.footer}</div>
      </footer>
    </>
  );
}