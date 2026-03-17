"use client";

import { motion } from "framer-motion";

export const ValidacionSistema = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-12 md:p-16 rounded-[3rem] border border-black text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-8 tracking-tight" style={{ color: '#000000' }}>
            Validá el sistema antes de hacer una inversión grande
          </h2>
          <p className="text-xl mb-12 leading-relaxed font-bold" style={{ color: '#000000' }}>
            No pedimos que confíes a ciegas. Construimos un primer módulo operativo para validar el sistema en tu operación real.
          </p>
          
          <div className="grid gap-6 text-left mb-12">
            {[
              "Construcción de un primer módulo funcional.",
              "Puesta en marcha con usuarios reales.",
              "Validación del enfoque antes de avanzar."
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-black">
                <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white text-xs font-black">✓</div>
                <span className="font-black" style={{ color: '#000000' }}>{text}</span>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-black mb-4" style={{ color: '#000000' }}>Por qué este modelo funciona mejor</h3>
          <p className="text-lg italic font-black" style={{ color: '#000000' }}>
            "En lugar de invertir una suma grande sin certezas, empezás con una base funcional que te permite ver resultados, ajustar y decidir con información real."
          </p>
        </div>
      </div>
    </section>
  );
};
