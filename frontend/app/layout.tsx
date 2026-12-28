import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TerminStudio – DE / EN",
  description: "Bilingual landing page with local Inter font",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}