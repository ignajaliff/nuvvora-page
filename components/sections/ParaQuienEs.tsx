"use client";

import { motion } from "framer-motion";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

export const ParaQuienEs = () => {
  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight" style={{ color: '#000000', opacity: 1 }}>
            ¿Es Nuvvora para tu empresa?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* SI */}
          <div className="group relative p-8 rounded-3xl bg-white border border-black transition-all duration-500">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: '#000000' }}>
              <span className="flex items-center justify-center w-8 h-8 rounded-full border border-black text-sm font-bold">✓</span>
              Para quién es
            </h3>
            <ul className="space-y-4">
              {[
                "Empresas que gestionan procesos críticos en Excel o mails.",
                "Equipos que pierden tiempo en tareas manuales y reprocesos.",
                "Negocios que necesitan un sistema propio, no genérico.",
                "Quienes buscan control operativo sin equipo técnico interno."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 font-medium" style={{ color: '#000000' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-black mt-2.5 flex-shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* NO */}
          <div className="group relative p-8 rounded-3xl bg-white border border-black transition-all duration-500">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ color: '#000000' }}>
              <span className="flex items-center justify-center w-8 h-8 rounded-full border border-black text-sm font-bold">✕</span>
              Para quién NO es
            </h3>
            <ul className="space-y-4">
              {[
                "Empresas que solo buscan el precio más bajo.",
                "Proyectos experimentales o ideas sin operación real.",
                "Negocios que no quieren cambiar su forma de trabajar.",
                "Empresas que no quieren involucrarse en el diagnóstico."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 font-medium" style={{ color: '#000000' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-black mt-2.5 flex-shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
