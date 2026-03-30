"use client";

import { motion } from "framer-motion";

export const ValidacionSistema = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Decor */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.1]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #2D5841 1px, transparent 1px),
            linear-gradient(to bottom, #2D5841 1px, transparent 1px)
          `,
          backgroundSize: '70px 70px',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 95%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 95%)',
        }}
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 max-w-4xl relative z-10"
      >
        <div className="bg-white p-12 md:p-16 rounded-[3rem] border border-black/5 shadow-2xl shadow-black/5 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light mb-8 tracking-tight text-[#141416]">
            Validá el sistema antes de hacer una inversión grande
          </h2>
          <p className="text-xl mb-12 leading-relaxed font-medium text-[#141416]/70">
            No pedimos que confíes a ciegas. Construimos un primer módulo operativo para validar el sistema en tu operación real.
          </p>
          
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid gap-6 text-left mb-12"
          >
            {[
              "Construcción de un primer módulo funcional.",
              "Puesta en marcha con usuarios reales.",
              "Validación del enfoque antes de avanzar."
            ].map((text, i) => (
              <motion.div 
                key={i} 
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  show: { opacity: 1, x: 0 }
                }}
                className="group/item flex items-center gap-4 p-5 rounded-2xl bg-white border border-[#141416]/5 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-black shadow-lg shadow-black/5" style={{ backgroundImage: 'linear-gradient(135deg, #2D5841 0%, #528E73 100%)' }}>✓</div>
                <span className="font-semibold text-[#141416]">{text}</span>
              </motion.div>
            ))}
          </motion.div>

          <h3 className="text-2xl font-semibold mb-4 text-[#141416]">Por qué este modelo funciona mejor</h3>
          <p className="text-lg italic font-medium text-[#141416]/70">
            "En lugar de invertir una suma grande sin certezas, empezás con una base funcional que te permite ver resultados, ajustar y decidir con información real."
          </p>
        </div>
      </motion.div>
    </section>
  );
};
