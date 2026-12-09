import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacidad | Nuvvora",
  // Página provisoria: quitá esta línea cuando esté el texto legal definitivo.
  robots: { index: false },
};

export default function Privacidad() {
  return <LegalPage title="Privacidad" />;
}
