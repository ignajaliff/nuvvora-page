"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "Desarrollo a medida",
    desc: "Creamos software único, adaptado exactamente a tus procesos. Sin plantillas, cada función se diseña para tu empresa.",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    title: "Todo incluido",
    desc: "Alojamiento, mantenimiento, soporte y actualizaciones cubiertos en una tarifa fija mensual. Cero preocupaciones.",
    color: "text-emerald-500",
    bg: "bg-emerald-50"
  },
  {
    title: "Optimización operativa",
    desc: "Analizamos tu forma de trabajar para detectar ineficiencias. El sistema no solo digitaliza: ordena tu negocio.",
    color: "text-purple-500",
    bg: "bg-purple-50"
  },
  {
    title: "IA Aplicada",
    desc: "Integramos inteligencia artificial donde aporta valor real, automatizando tareas y asistiendo la toma de decisiones.",
    color: "text-indigo-500",
    bg: "bg-indigo-50"
  },
  {
    title: "Seguridad y Respaldo",
    desc: "Tus datos siempre protegidos. Servidores seguros y backups automáticos constantes para tu tranquilidad.",
    color: "text-amber-500",
    bg: "bg-amber-50"
  },
  {
    title: "Escalable y Adaptable",
    desc: "Tu sistema crece con vos. Agregá módulos o usuarios sin rehacer todo ni enfrentar costos sorpresa.",
    color: "text-rose-500",
    bg: "bg-rose-50"
  }
];

export const Feature = () => {
  return (
    <section id="features" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 border-black text-black">Servicio de Desarrollo</Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight" style={{ color: '#000000', opacity: 1 }}>
            Todo lo que incluye nuestro acompañamiento
          </h2>
          <p className="text-lg font-bold" style={{ color: '#000000' }}>
            No solo entregamos código, entregamos una solución operativa integral que evoluciona con tu empresa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl bg-white border border-black transition-all duration-300 flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-black">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#000000' }}>{f.title}</h3>
              <p className="leading-relaxed text-sm sm:text-base font-medium" style={{ color: '#000000' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import { cn } from "@/lib/utils";
