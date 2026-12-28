"use client";

import { dictionaries } from "@/i18n/dictionaries";
import { useLocale } from "@/i18n/useLocale";
import { Navbar } from "./Navbar";

export function LandingPage() {
  const { locale, setLocale } = useLocale("de");
  const t = dictionaries[locale];

  const formattedSampleDate = new Intl.DateTimeFormat(
    locale === "de" ? "de-DE" : "en-GB",
    {
      weekday: "long",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Berlin",
    }
  ).format(new Date("2027-01-15T18:00:00+01:00"));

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
            {t.services.items.map((item) => (
              <article
                key={item.title}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 20,
                }}
              >
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 8px" }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: 14 }}>
                  {item.desc}
                </p>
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
          <div style={{ fontSize: 14, fontWeight: 500 }}>
            {t.bookingTeaser.sampleLabel}: {formattedSampleDate}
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