// app/page.tsx
import { LandingPage } from "@/components/LandingPage";
import { catalog, openSlots } from "@/lib/store.mjs";

export default function HomePage() {
  return <LandingPage catalog={catalog} openSlots={openSlots} />;
}
