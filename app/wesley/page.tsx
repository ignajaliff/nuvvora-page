"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

const MarcaPersonalCase = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const sliderImages = [
    {
      image: "/images/landinwesley.png",
      title: "Landing page de captación integrada al sistema",
      description: "Diseñamos una landing page enfocada en conversión, donde los interesados dejan sus datos a través de formularios. Toda la información capturada se envía automáticamente al sistema de gestión, sin intervención manual ni herramientas externas."
    },
    {
      image: "/images/loginwesley.png",
      title: "Acceso seguro con roles definidos",
      description: "El sistema cuenta con un inicio de sesión seguro y roles diferenciados. Wesley accede como administrador y su equipo como usuarios operativos, cada uno con permisos específicos según su función."
    },
    {
      image: "/images/leadswesley.png",
      title: "CRM centralizado de leads",
      description: "Todos los leads que llegan desde formularios se gestionan en un CRM visual. El dashboard muestra métricas clave como leads totales, nuevos, cerrados y perdidos, permitiendo un seguimiento claro del proceso comercial."
    },
    {
      image: "/images/clienteswesley.png",
      title: "Control de clientes y seguimiento de pagos",
      description: "Una vez que un lead se convierte en cliente, pasa automáticamente al módulo de clientes. Desde aquí se registran pagos, se visualiza el historial y cada movimiento impacta directamente en la contabilidad del sistema."
    },
    {
      image: "/images/contabilidad1wesley.png",
      title: "Resumen financiero en tiempo real",
      description: "El módulo de contabilidad centraliza ingresos y egresos en un dashboard claro y visual. Permite tener una visión rápida del estado financiero sin depender de planillas externas."
    },
    {
      image: "/images/contabilidad2wesley.png",
      title: "Control mensual de ingresos y gastos",
      description: "Vista detallada del movimiento mensual, con registro de gastos e ingresos, totales automáticos y posibilidad de cargar nuevos movimientos en segundos. Toda la información queda organizada, trazable y disponible en un solo lugar."
    }
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % sliderImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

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
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-12 transition-colors"
            >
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
              Sistema de captación, gestión y monetización de clientes para marca personal
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Plataforma a medida que centraliza leads, clientes, servicios, pagos y contabilidad en un solo sistema conectado a una landing page optimizada para conversión.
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
                
                {/* Navigation Arrows */}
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
              
              {/* Image Info Card */}
              <div className="border-t border-gray-200 p-6 bg-gray-50/50">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{sliderImages[currentImageIndex].title}</h3>
                <p className="text-gray-700 leading-relaxed">{sliderImages[currentImageIndex].description}</p>
                
                {/* Dots */}
                <div className="flex justify-center gap-2 mt-6">
                  {sliderImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === currentImageIndex
                          ? 'w-12 bg-gray-900'
                          : 'w-2 bg-gray-400 hover:bg-gray-500'
                      }`}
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
                    <Image
                      src="/images/losideaslogo.png"
                      alt="Logo Cliente"
                      width={120}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                </div>
                
                {/* Company Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Marca Personal</h2>
                  <p className="text-lg text-gray-600 mb-4">Italia</p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      Marca personal
                    </div>
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      Creación de contenido
                    </div>
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      Crecimiento en redes sociales
                    </div>
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      Venta de servicios digitales
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Testimonial */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 bg-gray-100 flex-shrink-0">
                  <Image 
                    src="/images/wesley.jpg" 
                    alt="Cliente" 
                    width={64} 
                    height={64} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold mb-1">Fundador & Creador</p>
                  <p className="text-sm text-gray-600 mb-3">Fundador & Creador</p>
                  <p className="text-gray-700 italic leading-relaxed">
                    "Pasé de manejar todo manualmente a tener un sistema que me permite escalar mis servicios, controlar clientes y enfocarme en crecer mi marca."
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
                <p>El cliente comenzó ofreciendo un único servicio empaquetado y evolucionó su modelo de negocio hacia un curso alojado en Skool, tres servicios independientes y captación de clientes mediante una landing page.</p>
                <p>Se desarrolló una landing page estratégica con formularios dinámicos según el servicio elegido, conectada a un sistema interno totalmente a medida que recibe y gestiona esos leads de forma automática y organizada.</p>
                <p>El sistema centraliza toda la operación del negocio digital: desde la captación de leads hasta la gestión de clientes, servicios contratados, pagos y contabilidad, todo en un único lugar sincronizado en tiempo real.</p>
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
                <p>Antes del desarrollo del sistema, el cliente enfrentaba múltiples desafíos operativos:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Los leads llegaban de forma desordenada sin un control centralizado</li>
                  <li>No había visibilidad del estado de cada cliente ni de los servicios contratados</li>
                  <li>El seguimiento dependía de mensajes, notas y herramientas separadas</li>
                  <li>La contabilidad y los impuestos se llevaban de forma manual con riesgo de errores</li>
                  <li>Pérdida de oportunidades por falta de organización</li>
                  <li>Poco tiempo para enfocarse en crecer la marca personal</li>
                </ul>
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
                  { 
                    title: 'Administrador', 
                    desc: 'Control total del sistema. Gestión de servicios, clientes, pagos y contabilidad.' 
                  },
                  { 
                    title: 'Colaborador', 
                    desc: 'Seguimiento de leads. Gestión de estados y contacto con clientes.' 
                  },
                  { 
                    title: 'Sistema automatizado', 
                    desc: 'Asignación de servicios, cálculo de impuestos, alertas y recordatorios.' 
                  },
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
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Gestión de Leads</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Recepción automática desde la landing page con clasificación por servicio solicitado</li>
                    <li>Estados personalizables (nuevo, negociando, cerrado) para seguimiento completo</li>
                    <li>Asignación automática a colaboradores para gestión eficiente</li>
                  </ul>
                </div>

                <div className="border-l-4 border-gray-700 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Gestión de Clientes</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Conversión de leads en clientes con un solo clic</li>
                    <li>Asignación de servicios contratados a cada cliente</li>
                    <li>Control de pagos y estados financieros en tiempo real</li>
                  </ul>
                </div>

                <div className="border-l-4 border-gray-900 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Contabilidad</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Resumen general financiero con ingresos y egresos por mes</li>
                    <li>Cálculo y registro automático de impuestos (F24)</li>
                    <li>Alertas automáticas por vencimientos de pagos e impuestos</li>
                    <li>Gastos recurrentes mensuales automatizados</li>
                  </ul>
                </div>

                <div className="border-l-4 border-gray-700 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Dashboard General</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>Métricas clave de leads, clientes y facturación</li>
                    <li>Resumen visual de todo el negocio en una sola vista</li>
                    <li>Actualización en tiempo real de todas las métricas</li>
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
                <p>El cliente profesionalizó completamente su operación centralizando todo su negocio digital en un solo sistema.</p>
                <p>Redujo el trabajo operativo manual de forma significativa y ahora puede escalar servicios sin perder control.</p>
                <p>La integración entre la landing page y el sistema interno permite captar, gestionar y monetizar clientes de forma fluida y organizada.</p>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Impacto</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border-l-4 border-gray-900 pl-4">
                  <p className="text-5xl font-bold text-gray-900 mb-2">+30 h</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Semanales ahorradas en gestión</p>
                </div>
                <div className="border-l-4 border-gray-700 pl-4">
                  <p className="text-5xl font-bold text-gray-900 mb-2">100%</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Control de leads y clientes</p>
                </div>
                <div className="border-l-4 border-gray-900 pl-4">
                  <p className="text-5xl font-bold text-gray-900 mb-2">0</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Errores en seguimiento y cobros</p>
                </div>
                <div className="border-l-4 border-gray-700 pl-4">
                  <p className="text-5xl font-bold text-gray-900 mb-2">100%</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Automatización de impuestos y gastos fijos</p>
                </div>
                <div className="border-l-4 border-gray-900 pl-4 col-span-1 md:col-span-3">
                  <p className="text-5xl font-bold text-gray-900 mb-2">Escalable</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Preparado para nuevos servicios y mayor volumen de clientes</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MarcaPersonalCase;

