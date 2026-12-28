export type Locale = "de" | "en";

export const dictionaries = {
  de: {
    brand: "TerminStudio",
    nav: {
      services: "Leistungen",
      booking: "Terminanfrage",
    },
    hero: {
      badge: "Demnächst verfügbar",
      title: "Termine einfach planen – klar, mobil und zuverlässig.",
      subtitle:
        "Diese Startseite bildet die Basis für unser zweisprachiges Buchungssystem mit Benachrichtigungen über Telegram und WhatsApp.",
      cta: "Vorschau ansehen",
    },
    services: {
      title: "Geplante Bausteine",
      items: [
        {
          title: "Zeitfenster-Auswahl",
          desc: "Konfliktfreie Slots mit Zeitzone Europe/Berlin.",
        },
        {
          title: "Sofortige Hinweise",
          desc: "Bestätigungen und Erinnerungen per Telegram & WhatsApp.",
        },
        {
          title: "Terminverwaltung",
          desc: "Übersicht für Bestätigen, Verschieben und Absagen.",
        },
      ],
    },
    bookingTeaser: {
      title: "Reservierungsmodul (Phase 2)",
      desc: "Die eigentliche Buchungslogik, Webhooks und das Admin-Panel werden im nächsten Schritt ergänzt.",
      sampleLabel: "Beispiel-Datum",
    },
    footer: "Lokale Schriftart Inter · DE / EN bereit",
  },
  en: {
    brand: "TerminStudio",
    nav: {
      services: "Services",
      booking: "Booking",
    },
    hero: {
      badge: "Coming soon",
      title: "Plan appointments effortlessly – clear, mobile, and reliable.",
      subtitle:
        "This landing page is the foundation for our bilingual booking system with Telegram and WhatsApp notifications.",
      cta: "Preview modules",
    },
    services: {
      title: "Planned Modules",
      items: [
        {
          title: "Slot Selection",
          desc: "Conflict-free time slots aligned with Europe/Berlin.",
        },
        {
          title: "Instant Alerts",
          desc: "Confirmations and reminders via Telegram & WhatsApp.",
        },
        {
          title: "Schedule Management",
          desc: "Dashboard to confirm, reschedule, and cancel bookings.",
        },
      ],
    },
    bookingTeaser: {
      title: "Booking Module (Phase 2)",
      desc: "Booking persistence, messaging webhooks, and the admin view will be added in the next iteration.",
      sampleLabel: "Sample date",
    },
    footer: "Local Inter font · DE / EN ready",
  },
} as const;