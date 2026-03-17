"use client";

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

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
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-black text-black font-bold">Casos de Éxito</Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6" style={{ color: '#000000', opacity: 1 }}>
            Proyectos que confían en nosotros
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((p) => (
            <div
              key={p.id}
              className="group bg-white rounded-[2.5rem] p-8 hover:shadow-2xl transition-all duration-500 border-2 border-black"
            >
              <div className="flex justify-between items-start mb-8">
                <Image src={p.companyLogo} alt={p.company} width={120} height={60} className="h-8 object-contain" />
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-black">
                  <Image src={p.clientPhoto} alt={p.clientName} width={64} height={64} className="object-cover h-full" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-4 h-14 line-clamp-2 leading-tight" style={{ color: '#000000' }}>
                {p.title}
              </h3>
              
              <p className="italic mb-8 line-clamp-4 text-sm leading-relaxed font-bold" style={{ color: '#000000' }}>
                {p.testimonio}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-black">
                <div>
                  <p className="text-sm font-black" style={{ color: '#000000' }}>{p.clientName}</p>
                  <p className="text-xs font-bold" style={{ color: '#000000', opacity: 0.7 }}>{p.clientRole}</p>
                </div>
                <a 
                  href={p.detailsUrl}
                  className="p-3 rounded-full bg-black text-white hover:bg-white hover:text-black border-2 border-black transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
