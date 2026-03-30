"use client";

import { motion } from "framer-motion";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

export const ParaQuienEs = () => {
  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden bg-[#F5F5F7]">
      {/* Background Decor - Restored to unified grid look */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.1]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #508B95 1px, transparent 1px),
            linear-gradient(to bottom, #508B95 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 95%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 95%)',
        }}
      />

      {/* 3. Content Layer (On Top of Glass) */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="container mx-auto px-4 relative z-10"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#141416]">
            ¿Es <span className="font-bold">N<span className="italic">uvvora</span></span> para tu empresa?
          </h2>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-[3rem] overflow-hidden border border-black/5 shadow-2xl bg-white flex flex-col md:flex-row min-h-[500px]">
            {/* Vertical Separator */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 z-20" 
                 style={{ backgroundImage: 'linear-gradient(to bottom, #dd7bbb, #d79f1e, #5a922c, #4c7894)' }} />

            {/* SI Side - Light/Green */}
            <div className="flex-1 p-10 md:p-14 relative group/si bg-white">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#2D5841]/5 to-transparent -mr-10 -mt-10 rounded-full blur-3xl" />
              
              <h3 className="text-3xl font-bold mb-8 flex items-center gap-4 text-[#141416]">
                <span className="flex items-center justify-center w-10 h-10 rounded-full text-white text-lg font-bold shadow-lg" style={{ backgroundImage: 'linear-gradient(135deg, #2D5841 0%, #528E73 100%)' }}>✓</span>
                Para quién es
              </h3>
              
              <ul className="space-y-6">
                {[
                  "Empresas que gestionan procesos críticos en Excel o mails.",
                  "Equipos que pierden tiempo en tareas manuales y reprocesos.",
                  "Negocios que necesitan un sistema propio, no genérico.",
                  "Quienes buscan control operativos sin equipo técnico interno."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4 font-medium text-[#141416]/80 group/li">
                    <div className="w-2 h-2 rounded-full mt-2.5 flex-shrink-0" style={{ backgroundColor: '#2D5841' }} />
                    <span className="text-lg leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* NO Side - Dark/Red */}
            <div className="flex-1 p-10 md:p-14 relative group/no bg-[#141416] text-[#F5F5F7]">
               <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-rose-500/10 to-transparent -ml-10 -mb-10 rounded-full blur-3xl" />

               <h3 className="text-3xl font-bold mb-8 flex items-center gap-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-rose-500 text-white text-lg font-bold shadow-lg shadow-rose-500/20">✕</span>
                Para quién NO es
              </h3>

              <ul className="space-y-6">
                {[
                  "Empresas que solo buscan el precio más bajo.",
                  "Proyectos experimentales o ideas sin operación real.",
                  "Negocios que no quieren cambiar su forma de trabajar.",
                  "Empresas que no quieren involucrarse en el diagnóstico."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4 font-medium text-[#F5F5F7]/70 group/li">
                    <div className="w-2 h-2 rounded-full mt-2.5 flex-shrink-0 bg-rose-500/50" />
                    <span className="text-lg leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
