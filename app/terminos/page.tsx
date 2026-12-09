import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Términos | Nuvvora",
  // Página provisoria: quitá esta línea cuando esté el texto legal definitivo.
  robots: { index: false },
};

export default function Terminos() {
  return <LegalPage title="Términos" />;
}
