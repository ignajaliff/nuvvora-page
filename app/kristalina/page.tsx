"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

const KristalinaCase = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const sliderImages = [
    {
      image: "/images/kinicio.png",
      title: "Accesos diferenciados por rol",
      description: "Sistema de login que separa claramente el acceso del administrador y de los vendedores, asegurando que cada perfil vea solo la información y acciones que le corresponden."
    },
    {
      image: "/images/kdashboard.png",
      title: "Control total del negocio en un solo panel",
      description: "Dashboard con métricas clave en tiempo real: presupuestos enviados y aceptados, unidades instaladas, ingresos mensuales y gráficos de rendimiento por tipo de instalación. Además, un feed de actividad muestra eventos recientes como presupuestos aceptados o nuevas instalaciones, permitiendo un seguimiento constante del negocio."
    },
    {
      image: "/images/kform.png",
      title: "Carga simple, gestión automática",
      description: "A partir de un único formulario con la información del edificio, el sistema genera y envía automáticamente propuestas comerciales y contratos al correo del cliente, reduciendo tareas manuales y tiempos administrativos."
    },
    {
      image: "/images/kcrm.png",
      title: "Seguimiento comercial centralizado",
      description: "Vista tipo CRM para gestionar todos los presupuestos enviados, con estados claros (enviado, aceptado, rechazado) y acciones directas para avanzar cada oportunidad sin perder seguimiento."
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
              Gestión automatizada de membresías y facturación
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              CRM automatizado y multirol que digitaliza cotizaciones, contratos y facturación para operar con mínima intervención manual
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
                      src="/images/kristalina-logo.png"
                      alt="Kristalina Logo"
                      width={120}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                </div>
                
                {/* Company Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Kristalina</h2>
                  <p className="text-lg text-gray-600 mb-4">Chile</p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      Tratamiento de agua
                    </div>
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      Membresías mensuales
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Testimonial */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 bg-gray-100 flex-shrink-0">
                  <Image 
                    src="/images/cliente-photo.png" 
                    alt="Cliente" 
                    width={64} 
                    height={64} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold mb-1">Eduardo Porro</p>
                  <p className="text-sm text-gray-600 mb-3">CEO & Fundador</p>
                  <p className="text-gray-700 italic leading-relaxed">
                    "Gracias a Nuvvora tuvimos 100% control de nuestros procesos desde un solo lugar"
                  </p>
                </div>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">
                Desafío
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                Kristalina necesitaba digitalizar todo su proceso comercial y administrativo, ya que su equipo de ventas manejaba cotizaciones, contratos y pagos de forma manual, lo que generaba demoras y errores. Buscaban una herramienta que automatizara la gestión sin tener que contratar más personal.
              </p>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">
                Solución desarrollada
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Diseñamos y desarrollamos una app web con inicio de sesión y tres roles principales:
              </p>

              <div className="space-y-6">
                <div className="border-l-4 border-gray-900 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Vendedores</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-gray-900">•</span>
                      <span>Acceso a un formulario interno para registrar nuevos clientes (administradores de edificios).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gray-900">•</span>
                      <span>Una automatización envía una cotización al cliente en menos de 20 segundos al completar el formulario.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gray-900">•</span>
                      <span>Sección de confirmación de cotización con botón para enviar contrato automáticamente cuando el cliente confirma el servicio.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gray-900">•</span>
                      <span>CRM interno para seguimiento de clientes.</span>
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-gray-700 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Contadores</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-gray-900">•</span>
                      <span>Panel para visualizar todos los clientes, pagos y deudas.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gray-900">•</span>
                      <span>Automatización que el día 28 de cada mes revisa clientes activos y envía facturas automáticamente.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gray-900">•</span>
                      <span>CRM contable propio para seguimiento financiero.</span>
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-gray-900 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Administradores</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-gray-900">•</span>
                      <span>Dashboard general con resumen de toda la operación.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-gray-900">•</span>
                      <span>Posibilidad de ver la información de vendedores y contadores en tiempo real.</span>
                    </li>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">
                Resultado
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg mb-4">
                Hoy Kristalina gestiona <span className="text-gray-900 font-bold">50 clientes activos</span> con solo 5 vendedores, 1 contador y 1 administrador (el CEO).
              </p>
              <p className="text-gray-700 leading-relaxed text-lg">
                El sistema automatizado permite que toda la empresa funcione con una mínima intervención humana, desde la cotización hasta la facturación mensual.
              </p>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">
                Impacto
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border-l-4 border-gray-900 pl-4">
                  <p className="text-5xl font-bold text-gray-900 mb-2">90%</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Reducción en tiempo de gestión</p>
                </div>
                <div className="border-l-4 border-gray-700 pl-4">
                  <p className="text-5xl font-bold text-gray-900 mb-2">0</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Errores humanos en contratos y facturación</p>
                </div>
                <div className="border-l-4 border-gray-900 pl-4">
                  <p className="text-5xl font-bold text-gray-900 mb-2">3x</p>
                  <p className="text-gray-600 uppercase tracking-wider text-sm">Escalabilidad lista para crecer sin aumentar el equipo</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default KristalinaCase;
