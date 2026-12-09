import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Completar } from "@/components/ui/completar";
import { Footer } from "@/components/sections/Footer";

/** Página legal provisoria. Reemplazá el marcador por el texto definitivo. */
export function LegalPage({ title }: { title: string }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="border-b border-line">
        <div className="contenedor flex h-nav items-center justify-between">
          <Link href="/" aria-label="Nuvvora, ir al inicio">
            <Image
              src="/images/nuvvora_logo.png"
              alt="Nuvvora Logo"
              width={120}
              height={45}
              className="-ml-2 h-auto w-[108px] md:w-[120px]"
              priority
            />
          </Link>
          <Link href="/" className="enlace texto-chico inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>
      </header>

      <main className="seccion flex-1">
        <div className="contenedor">
          <h1>{title}</h1>
          <p className="parrafo mt-6 md:mt-8">
            <Completar>COMPLETAR: texto legal</Completar>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
