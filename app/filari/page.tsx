"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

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
    <div className="min-h-screen bg-surface">

      <div className="w-full py-10 md:py-16">
        <div className="contenedor">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link href="/" className="enlace texto-chico mb-10 inline-flex items-center gap-2">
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
              <Badge variant="outline">
                Caso de Éxito
              </Badge>
            </div>
            <h1 className="mx-auto mb-6 max-w-4xl">
              Sistema de gestión de proyectos inmobiliarios
            </h1>
            <p className="parrafo texto-secundario mx-auto">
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
            <div className="tarjeta relative overflow-hidden">
              <div className="relative aspect-video bg-surface-alt">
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
                  className="boton boton--secundario boton--icono absolute left-4 top-1/2 -translate-y-1/2"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="boton boton--secundario boton--icono absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="border-t border-line p-6">
                <h3 className="mb-2">{sliderImages[currentImageIndex].title}</h3>
                <p className="texto-secundario">{sliderImages[currentImageIndex].description}</p>
                <div className="flex justify-center gap-2 mt-6">
                  {sliderImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-1.5 transition-all duration-300 ${idx === currentImageIndex ? 'w-8 bg-brand' : 'w-2 bg-ink-soft opacity-40 hover:opacity-100'}`}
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
            <div className="tarjeta relative p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8 pb-8 border-b border-line">
                {/* Logo */}
                <div className="flex-shrink-0">
                  <div className="flex h-32 w-32 items-center justify-center border border-line bg-surface p-4">
                    <Image src="/images/filari_logo.png" alt="Filari Logo" width={120} height={60} className="object-contain" />
                  </div>
                </div>
                
                {/* Company Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="mb-2">Filari</h2>
                  <p className="texto-secundario mb-4">Chile</p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="etiqueta etiqueta--fondo">
                      Gestión de proyectos
                    </div>
                    <div className="etiqueta etiqueta--fondo">
                      Plataforma SaaS
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Testimonial */}
              <div className="flex items-start gap-4">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-tag border border-line bg-surface-alt">
                  <Image 
                    src="/images/filari-photo.jpeg" 
                    alt="Cliente" 
                    width={64} 
                    height={64} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1">
                  <p className="enfasis mb-1">Rodrigo Estay</p>
                  <p className="etiqueta etiqueta--neutra mb-3">CEO & Fundador</p>
                  <p className="text-ink">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Descripción general</h2>
              <div className="space-y-4 text-ink">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Desafío</h2>
              <div className="space-y-4 text-ink">
                <p>Antes del desarrollo del sistema, Filari gestionaba la mayoría de sus procesos con herramientas dispersas: hojas de cálculo, correos y carpetas compartidas. Esto generaba:</p>
                <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-brand">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Solución desarrollada</h2>

              {/* Roles */}
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {[
                  { title: 'Constructora', desc: 'Carga avances, planos y documentos.' },
                  { title: 'ITO', desc: 'Supervisa, valida y emite reportes técnicos o RDIs.' },
                  { title: 'Cliente', desc: 'Visualiza el avance del proyecto en tiempo real.' },
                ].map((item, idx) => (
                  <div key={idx} className="tarjeta p-5">
                    <h3 className="mb-2">{item.title}</h3>
                    <p className="texto-chico texto-secundario">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Módulos */}
              <div className="space-y-6">
                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Control Documental Técnico</h3>
                  <ul className="texto-secundario space-y-2">
                    <li>Repositorio central con todos los planos, informes y archivos técnicos.</li>
                    <li>Control de versiones automático con histórico por actualización.</li>
                    <li>Notificaciones automáticas al subir nuevos documentos.</li>
                  </ul>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">RDI (Registro de Instrucciones)</h3>
                  <ul className="texto-secundario space-y-2">
                    <li>Módulo para registrar y clasificar instrucciones o incidencias.</li>
                    <li>Filtros por estado, prioridad, fecha y responsable.</li>
                    <li>Historial completo de decisiones técnicas tomadas.</li>
                  </ul>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Dashboard de Proyecto</h3>
                  <ul className="texto-secundario space-y-2">
                    <li>Visualización de avance, tareas y documentos pendientes.</li>
                    <li>Adaptado a cada rol: cliente ve progreso, ITO ve alertas y constructora ve pendientes.</li>
                  </ul>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Configuración personalizada</h3>
                  <ul className="texto-secundario space-y-2">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Resultado</h2>
              <div className="space-y-4 text-ink">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Impacto</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">+40 h</p>
                  <p className="etiqueta etiqueta--neutra">Ahorro semanal</p>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">0</p>
                  <p className="etiqueta etiqueta--neutra">Documentos perdidos</p>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">150+</p>
                  <p className="etiqueta etiqueta--neutra">Usuarios activos</p>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">10+</p>
                  <p className="etiqueta etiqueta--neutra">Procesos automatizados</p>
                </div>
                <div className="border-l-2 border-brand pl-4 col-span-1 md:col-span-2 lg:col-span-1">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">Total</p>
                  <p className="etiqueta etiqueta--neutra">Control real de proyectos</p>
                </div>
                <div className="border-l-2 border-brand pl-4 col-span-1 md:col-span-3">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">Escalable</p>
                  <p className="etiqueta etiqueta--neutra">Nuevos proyectos sin reestructurar</p>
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
