"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Box, Settings, Lock, Sparkles, Search, Shield, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GlowingEffect } from "@/components/ui/glowing-effect";

const features = [
  {
    title: "Desarrollo a medida",
    desc: "Creamos software único, adaptado exactamente a tus procesos. Sin plantillas, cada función se diseña para tu empresa.",
    icon: <Box className="h-6 w-6" />,
  },
  {
    title: "Todo incluido",
    desc: "Alojamiento, mantenimiento, soporte y actualizaciones cubiertos en una tarifa fija mensual. Cero preocupaciones.",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    title: "Optimización operativa",
    desc: "Analizamos tu forma de trabajar para detectar ineficiencias. El sistema no solo digitaliza: ordena tu negocio.",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "IA Aplicada",
    desc: "Integramos inteligencia artificial donde aporta valor real, automatizando tareas y asistiendo la toma de decisiones.",
    icon: <Sparkles className="h-6 w-6" />,
  },
  {
    title: "Seguridad y Respaldo",
    desc: "Tus datos siempre protegidos. Servidores seguros y backups automáticos constantes para tu tranquilidad.",
    icon: <Lock className="h-6 w-6" />,
  },
  {
    title: "Escalable y Adaptable",
    desc: "Tu sistema crece con vos. Agregá módulos o usuarios sin rehacer todo ni enfrentar costos sorpresa.",
    icon: <Search className="h-6 w-6" />,
  }
];

export const Feature = () => {
  return (
    <section id="features" className="relative py-24 md:py-32 overflow-hidden">
      {/* SVG Gradient Definition */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="feature-icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dd7bbb" />
            <stop offset="33%" stopColor="#d79f1e" />
            <stop offset="66%" stopColor="#5a922c" />
            <stop offset="100%" stopColor="#4c7894" />
          </linearGradient>
        </defs>
      </svg>
      {/* Background Decor */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.1]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #62A4B0 1px, transparent 1px),
            linear-gradient(to bottom, #62A4B0 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 95%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 95%)',
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="outline" className="mb-4 border-[#141416]/20 text-[#141416]/60 font-medium">Servicio de Desarrollo</Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#141416] mb-8">
            Todo lo que incluye nuestro acompañamiento
          </h2>
          <p className="text-lg font-medium text-[#141416]/70">
            No solo entregamos código, entregamos una solución operativa integral que evoluciona con tu empresa.
          </p>
        </motion.div>

        <motion.ul 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto"
        >
          {features.map((f, i) => (
            <motion.li 
              key={i} 
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
              className="min-h-[16rem] list-none"
            >
              <div className="relative h-full rounded-[2.5rem] border border-black/5 p-2 md:p-3">
                <GlowingEffect
                  spread={40}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                />
                <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[2rem] border border-black/5 bg-white p-8 shadow-sm transition-all duration-300 group hover:scale-[1.01]">
                  <div className="relative flex-1">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 relative group/icon">
                       {/* Subtle multi-color glow behind the icon */}
                       <div className="absolute inset-0 bg-gradient-to-br from-[#dd7bbb] via-[#d79f1e] to-[#4c7894] opacity-20 blur-xl group-hover/icon:opacity-30 transition-opacity" />
                       <div className="relative z-10 w-8 h-8 flex items-center justify-center">
                          {f.icon && React.cloneElement(f.icon as React.ReactElement, { 
                            stroke: "url(#feature-icon-gradient)",
                            className: "w-8 h-8 stroke-[1.5]",
                          })}
                       </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-[#141416]">
                        {f.title}
                      </h3>
                      <p className="leading-relaxed text-sm sm:text-base font-medium text-[#141416]/70">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

import { cn } from "@/lib/utils";
