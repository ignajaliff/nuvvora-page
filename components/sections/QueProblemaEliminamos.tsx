"use client";

import { motion } from "framer-motion";

export const QueProblemaEliminamos = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight" style={{ color: '#000000', opacity: 1 }}>
              Qué problema eliminamos
            </h2>
          </div>

          <div className="grid gap-4 mb-16">
            {[
              "Procesos manuales que consumen horas todos los días.",
              "Errores por carga duplicada o información desactualizada.",
              "Dependencia de personas clave para que la operación funcione.",
              "Falta de visibilidad para tomar decisiones a tiempo.",
              "Sistemas viejos que nadie mantiene o entiende."
            ].map((text, i) => (
              <div
                key={i}
                className="flex items-center gap-6 p-6 rounded-2xl border border-black bg-white transition-all duration-300"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl border border-black flex items-center justify-center text-lg font-bold text-black bg-white">
                  ✕
                </div>
                <p className="text-lg font-bold" style={{ color: '#000000' }}>{text}</p>
              </div>
            ))}
          </div>

          <div className="text-center p-10 rounded-[3rem] bg-black text-white border-4 border-black">
            <p className="text-2xl md:text-3xl font-black italic leading-relaxed">
              "Nuestro trabajo no es crear software.<br className="hidden md:block" />
              Es hacer que estos problemas dejen de costarte dinero cada mes."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
