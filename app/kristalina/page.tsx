"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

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
    <div className="min-h-screen bg-surface">

      <div className="w-full py-10 md:py-16">
        <div className="contenedor">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/"
              className="enlace texto-chico mb-10 inline-flex items-center gap-2"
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
              <Badge variant="outline">
                Caso de Éxito
              </Badge>
            </div>
            <h1 className="mx-auto mb-6 max-w-4xl">
              Gestión automatizada de membresías y facturación
            </h1>
            <p className="parrafo texto-secundario mx-auto">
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
                
                {/* Navigation Arrows */}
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
              
              {/* Image Info Card */}
              <div className="border-t border-line p-6">
                <h3 className="mb-2">{sliderImages[currentImageIndex].title}</h3>
                <p className="texto-secundario">{sliderImages[currentImageIndex].description}</p>
                
                {/* Dots */}
                <div className="flex justify-center gap-2 mt-6">
                  {sliderImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-1.5 transition-all duration-300 ${
                        idx === currentImageIndex
                          ? 'w-8 bg-brand'
                          : 'w-2 bg-ink-soft opacity-40 hover:opacity-100'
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
            <div className="tarjeta relative p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8 pb-8 border-b border-line">
                {/* Logo */}
                <div className="flex-shrink-0">
                  <div className="flex h-32 w-32 items-center justify-center border border-line bg-surface p-4">
                    <Image
                      src="/images/kristalina_logo.png"
                      alt="Kristalina Logo"
                      width={120}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                </div>
                
                {/* Company Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="mb-2">Kristalina</h2>
                  <p className="texto-secundario mb-4">Chile</p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="etiqueta etiqueta--fondo">
                      Tratamiento de agua
                    </div>
                    <div className="etiqueta etiqueta--fondo">
                      Membresías mensuales
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Testimonial */}
              <div className="flex items-start gap-4">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-tag border border-line bg-surface-alt">
                  <Image 
                    src="/images/cliente-photo.png" 
                    alt="Cliente" 
                    width={64} 
                    height={64} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1">
                  <p className="enfasis mb-1">Eduardo Porro</p>
                  <p className="etiqueta etiqueta--neutra mb-3">CEO & Fundador</p>
                  <p className="text-ink">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">
                Desafío
              </h2>
              <p className="text-ink">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">
                Solución desarrollada
              </h2>
              <p className="mb-6 text-ink">
                Diseñamos y desarrollamos una app web con inicio de sesión y tres roles principales:
              </p>

              <div className="space-y-6">
                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-3">Vendedores</h3>
                  <ul className="texto-secundario space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="enfasis">•</span>
                      <span>Acceso a un formulario interno para registrar nuevos clientes (administradores de edificios).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="enfasis">•</span>
                      <span>Una automatización envía una cotización al cliente en menos de 20 segundos al completar el formulario.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="enfasis">•</span>
                      <span>Sección de confirmación de cotización con botón para enviar contrato automáticamente cuando el cliente confirma el servicio.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="enfasis">•</span>
                      <span>CRM interno para seguimiento de clientes.</span>
                    </li>
                  </ul>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-3">Contadores</h3>
                  <ul className="texto-secundario space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="enfasis">•</span>
                      <span>Panel para visualizar todos los clientes, pagos y deudas.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="enfasis">•</span>
                      <span>Automatización que el día 28 de cada mes revisa clientes activos y envía facturas automáticamente.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="enfasis">•</span>
                      <span>CRM contable propio para seguimiento financiero.</span>
                    </li>
                  </ul>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-3">Administradores</h3>
                  <ul className="texto-secundario space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="enfasis">•</span>
                      <span>Dashboard general con resumen de toda la operación.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="enfasis">•</span>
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">
                Resultado
              </h2>
              <p className="mb-4 text-ink">
                Hoy Kristalina gestiona <span className="enfasis">50 clientes activos</span> con solo 5 vendedores, 1 contador y 1 administrador (el CEO).
              </p>
              <p className="text-ink">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">
                Impacto
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">90%</p>
                  <p className="etiqueta etiqueta--neutra">Reducción en tiempo de gestión</p>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">0</p>
                  <p className="etiqueta etiqueta--neutra">Errores humanos en contratos y facturación</p>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">3x</p>
                  <p className="etiqueta etiqueta--neutra">Escalabilidad lista para crecer sin aumentar el equipo</p>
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
