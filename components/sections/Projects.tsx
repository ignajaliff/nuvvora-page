"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Gestión de proyectos inmobiliarios",
    company: "Filari",
    companyLogo: "/images/filari-logo.png",
    clientPhoto: "/images/filari-photo.jpeg",
    clientName: "Rodrigo Estay",
    clientRole: "CEO & Fundador",
    testimonio: "“Hoy gestionamos todos nuestros proyectos en un solo sistema, con control total y trazabilidad real.”",
    detailsUrl: "/filari"
  },
  {
    id: 2,
    title: "Membresías y facturación automatizada",
    company: "Kristalina",
    companyLogo: "/images/kristalina-logo.png",
    clientPhoto: "/images/cliente-photo.png",
    clientName: "Eduardo Porro",
    clientRole: "CEO & Fundador",
    testimonio: "“Automatizamos presupuestos, contratos e instalaciones y ganamos control total del negocio.”",
    detailsUrl: "/kristalina"
  },
  {
    id: 3,
    title: "Digitalización de Pinturería Rodeo",
    company: "Pinturería Rodeo",
    companyLogo: "/images/rodeologo.png",
    clientPhoto: "/images/pintureria.avif",
    clientName: "Leo Oscar Herrera",
    clientRole: "CEO & Fundador",
    testimonio: "“Centralizamos stock, precios y presupuestos de todas las sucursales en una sola plataforma.”",
    detailsUrl: "/pintureria-rodeo"
  },
  {
    id: 4,
    title: "Gestión y monetización para marca personal",
    company: "Wesley",
    companyLogo: "/images/losideaslogo.png",
    clientPhoto: "/images/wesley.jpg",
    clientName: "Wesley",
    clientRole: "Fundador & Creador",
    testimonio: "“Pasé de manejar todo manualmente a tener un sistema que me permite escalar mis servicios, controlar clientes y enfocarme en mi marca.”",
    detailsUrl: "/wesley"
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      {/* SVG Gradient Definition */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="project-icon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dd7bbb" />
            <stop offset="33%" stopColor="#d79f1e" />
            <stop offset="66%" stopColor="#5a922c" />
            <stop offset="100%" stopColor="#4c7894" />
          </linearGradient>
        </defs>
      </svg>

      {/* Background Decor */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #8589B8 1px, transparent 1px),
            linear-gradient(to bottom, #8589B8 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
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
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-[#141416]/20 text-[#141416]/60 font-medium">Casos de Éxito</Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#1E1E20]">
            Proyectos que confían en nosotros
          </h2>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-7xl mx-auto"
        >
          {projects.map((p) => (
            <motion.div
              key={p.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
              }}
              className="group relative bg-white rounded-[2.5rem] p-10 shadow-xl shadow-black/5 transition-all duration-500 border border-black/5 hover:scale-[1.02] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#8589B8]/5 to-transparent -mr-8 -mt-8 rounded-full blur-2xl transition-all" />
              <div className="flex justify-between items-start mb-8">
                <Image src={p.companyLogo} alt={p.company} width={120} height={60} className="h-8 object-contain" />
                <div className="w-16 h-16 rounded-full overflow-hidden border border-[#141416]/10">
                  <Image src={p.clientPhoto} alt={p.clientName} width={64} height={64} className="object-cover h-full" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-4 h-14 line-clamp-2 leading-tight text-[#1E1E20]">
                {p.title}
              </h3>
              
              <p className="italic mb-8 line-clamp-4 text-sm leading-relaxed font-medium text-[#141416]/70">
                {p.testimonio}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-[#141416]/5">
                <div>
                  <p className="text-sm font-black text-[#1E1E20]">{p.clientName}</p>
                  <p className="text-xs font-bold text-[#1E1E20]/70">{p.clientRole}</p>
                </div>
                <Link 
                  href={p.detailsUrl}
                  className="p-3 rounded-full bg-[#1E1E20] hover:scale-110 transition-all duration-300 shadow-lg shadow-black/20"
                >
                  <ExternalLink className="w-4 h-4" stroke="url(#project-icon-gradient)" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
