"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

const FilariCase = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const sliderImages = [
    {
      image: "/images/loginfilari.png",
      title: "Acceso seguro y centralizado",
      description: "Ingreso por usuario y rol para que cada actor acceda solo a la información que necesita."
    },
    {
      image: "/images/dashboardfilari.png",
      title: "Visión completa del proyecto en tiempo real",
      description: "Un único panel que resume el estado del proyecto, avances, pendientes y documentación clave."
    },
    {
      image: "/images/controldocumentalfilari.png",
      title: "Control documental técnico",
      description: "Planos, informes y documentos organizados, con control de versiones y trazabilidad completa."
    },
    {
      image: "/images/reunionesfilari.png",
      title: "Reuniones y bitácora de obra",
      description: "Registro centralizado de reuniones, acuerdos y decisiones técnicas, siempre accesible."
    },
    {
      image: "/images/colaboradoresfilari.png",
      title: "CColaboradores y roles del proyecto",
      description: "Gestión clara de todos los participantes del proyecto según su rol y responsabilidades."
    },
    {
      image: "/images/calidadfilari.png",
      title: "Control de calidad de unidades",
      description: "Seguimiento del estado de cada departamento, observaciones y validaciones de calidad."
    }
  ];

  const nextImage = () => setCurrentImageIndex((p) => (p + 1) % sliderImages.length);
  const prevImage = () => setCurrentImageIndex((p) => (p - 1 + sliderImages.length) % sliderImages.length);

  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      {/* Grid Pattern Background */}
      <GridPattern
        width={40}
        height={40}
        x={-1}
        y={-1}
        squares={[
          [4, 4],
          [5, 1],
          [8, 2],
          [5, 3],
          [5, 5],
          [10, 10],
          [12, 15],
          [15, 10],
          [10, 15],
          [15, 10],
          [10, 15],
          [15, 10],
        ]}
        className={cn(
          "[mask-image:radial-gradient(400px_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 absolute z-0",
        )}
      />

      <div className="relative z-10 w-full py-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link href="/" className="inline-flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-12 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Volver</span>
            </Link>
          </motion.div>

          {/* Hero Title Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="mb-6">
              <Badge variant="outline" className="border-gray-300 text-gray-900">
                Caso de Éxito
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-tighter font-regular text-gray-900 mb-6 max-w-4xl mx-auto">
              Sistema de gestión de proyectos inmobiliarios
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Software personalizado que conecta constructoras, ITOs y clientes en una plataforma unificada con transparencia y control en tiempo real
            </p>
          </motion.div>

          {/* Image Gallery Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-6xl mx-auto mb-20"
          >
            <div className="relative border border-gray-200 rounded-xl overflow-hidden bg-white/40 shadow-sm">
              <div className="relative aspect-video bg-gray-50">
                <Image
                  src={sliderImages[currentImageIndex].image}
                  alt={sliderImages[currentImageIndex].title}
                  width={800}
                  height={600}
                  className="w-full h-full object-contain"
                  priority
                />

                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg text-gray-700 p-3 rounded-full transition-all duration-300 border border-gray-200"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg text-gray-700 p-3 rounded-full transition-all duration-300 border border-gray-200"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="border-t border-gray-200 p-6 bg-gray-50/50">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{sliderImages[currentImageIndex].title}</h3>
                <p className="text-gray-700 leading-relaxed">{sliderImages[currentImageIndex].description}</p>
                <div className="flex justify-center gap-2 mt-6">
                  {sliderImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${idx === currentImageIndex ? 'w-12 bg-gray-900' : 'w-2 bg-gray-400 hover:bg-gray-500'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Client Information Section - Modern Design */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-5xl mx-auto mb-20"
          >
            <div className="relative border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8 pb-8 border-b border-gray-200">
                {/* Logo */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 rounded-xl bg-white p-4 border border-gray-200 shadow-sm flex items-center justify-center">
                    <Image src="/images/filari-logo.png" alt="Filari Logo" width={120} height={60} className="object-contain" />
                  </div>
                </div>
                
                {/* Company Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Filari</h2>
                  <p className="text-lg text-gray-600 mb-4">Chile</p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      Gestión de proyectos
                    </div>
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      Plataforma SaaS
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Testimonial */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 bg-gray-100 flex-shrink-0">
                  <Image 
                    src="/images/filari-photo.jpeg" 
                    alt="Cliente" 
                    width={64} 
                    height={64} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold mb-1">Rodrigo Estay</p>
                  <p className="text-sm text-gray-600 mb-3">CEO & Fundador</p>
                  <p className="text-gray-700 italic leading-relaxed">
                    "Hoy gestionamos todos nuestros proyectos en un solo sistema, con control total y trazabilidad real."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Descripción general */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto mb-16"
          >
            <div className="border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Descripción general</h2>
              <div className="text-gray-700 leading-relaxed space-y-4 text-lg">
                <p>Desarrollamos un software de gestión personalizado para Filari, una empresa dedicada a la organización y supervisión de proyectos inmobiliarios.</p>
                <p>Filari actúa como el nexo entre el cliente/inversionista, la constructora y los ITO (inspectores técnicos de obra), garantizando que cada proyecto avance correctamente.</p>
                <p>El sistema que creamos se adaptó completamente a los procesos internos de Filari, centralizando la comunicación, la documentación y la trazabilidad de proyectos en una única plataforma moderna y eficiente.</p>
              </div>
            </div>
          </motion.div>

          {/* Desafío */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto mb-16"
          >
            <div className="border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Desafío</h2>
              <div className="text-gray-700 leading-relaxed space-y-4 text-lg">
                <p>Antes del desarrollo del sistema, Filari gestionaba la mayoría de sus procesos con herramientas dispersas: hojas de cálculo, correos y carpetas compartidas. Esto generaba:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Desorganización y pérdida de versiones de planos y documentos técnicos.</li>
                  <li>Falta de visibilidad del avance de obra en tiempo real.</li>
                  <li>Desconexión entre actores (constructora, ITO y cliente).</li>
                  <li>Tiempos de respuesta lentos y duplicación de tareas manuales.</li>
                </ul>
                <p className="mt-4">El desafío era diseñar una plataforma capaz de reflejar su flujo operativo real, permitiendo que cada rol trabaje con la información exacta que necesita.</p>
              </div>
            </div>
          </motion.div>

          {/* Solución Desarrollada */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto mb-16"
          >
            <div className="border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Solución desarrollada</h2>

              {/* Roles */}
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {[
                  { title: 'Constructora', desc: 'Carga avances, planos y documentos.' },
                  { title: 'ITO', desc: 'Supervisa, valida y emite reportes técnicos o RDIs.' },
                  { title: 'Cliente', desc: 'Visualiza el avance del proyecto en tiempo real.' },
                ].map((item, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-5 bg-white/50">
                    <h3 className="text-gray-900 font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Módulos */}
              <div className="space-y-6">
                <div className="border-l-4 border-gray-900 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Control Documental Técnico</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Repositorio central con todos los planos, informes y archivos técnicos.</li>
                    <li>Control de versiones automático con histórico por actualización.</li>
                    <li>Notificaciones automáticas al subir nuevos documentos.</li>
                  </ul>
                </div>

                <div className="border-l-4 border-gray-700 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">RDI (Registro de Instrucciones)</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Módulo para registrar y clasificar instrucciones o incidencias.</li>
                    <li>Filtros por estado, prioridad, fecha y responsable.</li>
                    <li>Historial completo de decisiones técnicas tomadas.</li>
                  </ul>
                </div>

                <div className="border-l-4 border-gray-900 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Dashboard de Proyecto</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Visualización de avance, tareas y documentos pendientes.</li>
                    <li>Adaptado a cada rol: cliente ve progreso, ITO ve alertas y constructora ve pendientes.</li>
                  </ul>
                </div>

                <div className="border-l-4 border-gray-700 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Configuración personalizada</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Sistema con los colores, logos y estilo visual de Filari.</li>
                    <li>Estructura modular para añadir nuevas constructoras y proyectos sin alterar el flujo.</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Resultado */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto mb-16"
          >
            <div className="border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Resultado</h2>
              <div className="text-gray-700 leading-relaxed space-y-4 text-lg">
                <p>El sistema se integró perfectamente en la operación diaria de Filari.</p>
                <p>Ahora pueden gestionar proyectos completos en un entorno único, sin depender de herramientas externas.</p>
                <p>El flujo de comunicación entre clientes, constructores e ITOs se volvió más fluido y transparente.</p>
              </div>
            </div>
          </motion.div>

          {/* Impacto */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto mb-20"
          >
            <div className="border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <h2 className="text-3xl font-bold text-[#1E1E20] mb-6 border-b border-gray-200 pb-4">Impacto</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border-l-4 border-[#1E1E20] pl-4">
                  <p className="text-5xl font-bold text-[#1E1E20] mb-2">+40 h</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Ahorro semanal</p>
                </div>
                <div className="border-l-4 border-gray-700 pl-4">
                  <p className="text-5xl font-bold text-[#1E1E20] mb-2">0</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Documentos perdidos</p>
                </div>
                <div className="border-l-4 border-[#1E1E20] pl-4">
                  <p className="text-5xl font-bold text-[#1E1E20] mb-2">150+</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Usuarios activos</p>
                </div>
                <div className="border-l-4 border-gray-700 pl-4">
                  <p className="text-5xl font-bold text-[#1E1E20] mb-2">10+</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Procesos automatizados</p>
                </div>
                <div className="border-l-4 border-[#1E1E20] pl-4 col-span-1 md:col-span-2 lg:col-span-1">
                  <p className="text-5xl font-bold text-[#1E1E20] mb-2">Total</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Control real de proyectos</p>
                </div>
                <div className="border-l-4 border-gray-900 pl-4 col-span-1 md:col-span-3">
                  <p className="text-5xl font-bold text-[#1E1E20] mb-2">Escalable</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Nuevos proyectos sin reestructurar</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FilariCase;
