"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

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
              Sistema de captación, gestión y monetización de clientes para marca personal
            </h1>
            <p className="parrafo texto-secundario mx-auto">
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
                      src="/images/wesley_logo.png"
                      alt="Logo Cliente"
                      width={120}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                </div>
                
                {/* Company Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="mb-2">Marca Personal</h2>
                  <p className="texto-secundario mb-4">Italia</p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="etiqueta etiqueta--fondo">
                      Marca personal
                    </div>
                    <div className="etiqueta etiqueta--fondo">
                      Creación de contenido
                    </div>
                    <div className="etiqueta etiqueta--fondo">
                      Crecimiento en redes sociales
                    </div>
                    <div className="etiqueta etiqueta--fondo">
                      Venta de servicios digitales
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Testimonial */}
              <div className="flex items-start gap-4">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-tag border border-line bg-surface-alt">
                  <Image 
                    src="/images/wesley.jpg" 
                    alt="Cliente" 
                    width={64} 
                    height={64} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1">
                  <p className="enfasis mb-1">Fundador & Creador</p>
                  <p className="etiqueta etiqueta--neutra mb-3">Fundador & Creador</p>
                  <p className="text-ink">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Descripción general</h2>
              <div className="space-y-4 text-ink">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Desafío</h2>
              <div className="space-y-4 text-ink">
                <p>Antes del desarrollo del sistema, el cliente enfrentaba múltiples desafíos operativos:</p>
                <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-brand">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Solución desarrollada</h2>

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
                  <div key={idx} className="tarjeta p-5">
                    <h3 className="mb-2">{item.title}</h3>
                    <p className="texto-chico texto-secundario">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Módulos */}
              <div className="space-y-6">
                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Gestión de Leads</h3>
                  <ul className="texto-secundario space-y-2">
                    <li>Recepción automática desde la landing page con clasificación por servicio solicitado</li>
                    <li>Estados personalizables (nuevo, negociando, cerrado) para seguimiento completo</li>
                    <li>Asignación automática a colaboradores para gestión eficiente</li>
                  </ul>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Gestión de Clientes</h3>
                  <ul className="texto-secundario space-y-2">
                    <li>Conversión de leads en clientes con un solo clic</li>
                    <li>Asignación de servicios contratados a cada cliente</li>
                    <li>Control de pagos y estados financieros en tiempo real</li>
                  </ul>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Contabilidad</h3>
                  <ul className="texto-secundario space-y-2">
                    <li>Resumen general financiero con ingresos y egresos por mes</li>
                    <li>Cálculo y registro automático de impuestos (F24)</li>
                    <li>Alertas automáticas por vencimientos de pagos e impuestos</li>
                    <li>Gastos recurrentes mensuales automatizados</li>
                  </ul>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Dashboard General</h3>
                  <ul className="texto-secundario space-y-2">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Resultado</h2>
              <div className="space-y-4 text-ink">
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
            <div className="tarjeta p-6 md:p-8">
              <h2 className="mb-6 border-b border-line pb-4">Impacto</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">+30 h</p>
                  <p className="etiqueta etiqueta--neutra">Semanales ahorradas en gestión</p>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">100%</p>
                  <p className="etiqueta etiqueta--neutra">Control de leads y clientes</p>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">0</p>
                  <p className="etiqueta etiqueta--neutra">Errores en seguimiento y cobros</p>
                </div>
                <div className="border-l-2 border-brand pl-4">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">100%</p>
                  <p className="etiqueta etiqueta--neutra">Automatización de impuestos y gastos fijos</p>
                </div>
                <div className="border-l-2 border-brand pl-4 col-span-1 md:col-span-3">
                  <p className="cifra mb-2 text-[32px] md:text-[44px]">Escalable</p>
                  <p className="etiqueta etiqueta--neutra">Preparado para nuevos servicios y mayor volumen de clientes</p>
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

