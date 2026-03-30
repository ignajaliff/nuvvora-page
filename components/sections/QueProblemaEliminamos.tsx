"use client";

import { motion } from "framer-motion";

export const QueProblemaEliminamos = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Decor */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #8589B8 1px, transparent 1px),
            linear-gradient(to bottom, #8589B8 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 90%)',
        }}
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="container mx-auto px-4 relative z-10"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#141416]">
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
                className="group flex items-center gap-6 p-6 rounded-2xl border border-black/5 bg-white/80 backdrop-blur-sm shadow-xl shadow-black/5 transition-all duration-300 hover:scale-[1.01] hover:bg-white"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl border border-black/5 flex items-center justify-center text-lg font-bold text-white shadow-md" style={{ backgroundImage: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)' }}>
                  ✕
                </div>
                <p className="text-lg font-semibold text-[#141416]/80">{text}</p>
              </div>
            ))}
          </div>

          <div className="relative group max-w-5xl mx-auto overflow-hidden rounded-[2.5rem] shadow-2xl shadow-black/10 transition-all duration-500 hover:scale-[1.01]">
            <div 
              className="absolute inset-0"
              style={{ backgroundImage: 'linear-gradient(135deg, #2D5841 0%, #528E73 30%, #9E9C7E 50%, #9E9C7E 70%, #41604D 100%)' }}
            />
            <div className="relative z-10 p-10 md:p-14 text-center">
              <p className="text-lg md:text-2xl font-light italic leading-relaxed text-white">
                "Nuestro trabajo no es solo crear software.<br />
                Es hacer que estos problemas dejen de costarte dinero cada mes."
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
