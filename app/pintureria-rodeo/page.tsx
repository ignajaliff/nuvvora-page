"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const PintureriaRodeoCase = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const sliderImages = [
    {
      image: "/images/loginrodeo.png",
      title: "Acceso centralizado para todas las sucursales",
      description: "Ingreso seguro con roles definidos para administradores y sucursales."
    },
    {
      image: "/images/dashboardrodeo.png",
      title: "Control del negocio en tiempo real",
      description: "Resumen general de productos, precios, presupuestos creados y crecimiento semanal."
    },
    {
      image: "/images/stockrodeo.png",
      title: "Stock unificado por sucursal",
      description: "Visualización precisa de unidades disponibles por producto en cada sucursal."
    },
    { 
      image: "/images/productosrodeo.png",
      title: "Gestión ágil de catálogo",
      description: "Búsqueda rápida entre más de 300 productos, con variantes y precios actualizados."
    },
    {
      image: "/images/presupuesto1rodeo.png",
      title: "Creación de presupuestos en segundos",
      description: "Armado de presupuestos personalizados con descuentos, variantes y precios ajustables."
    },
    {
      image: "/images/presupuesto2rodeo.png",
      title: "Presupuestos listos para enviar",
      description: "Generación automática de PDF profesional al instante."
    },
    {
      image: "/images/converzacionesrodeo.png",
      title: "Atención al cliente centralizada",
      description: "Chat en tiempo real con chatbot y opción de tomar el control manual cuando es necesario."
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
              Digitalizamos la gestión completa de pinturerías
            </h1>
            <p className="parrafo texto-secundario mx-auto">
              Sistema a medida que reemplazó planillas Excel y catálogos impresos por una plataforma moderna conectada en tiempo real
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
                      src="/images/rodeo_logo.png"
                      alt="Pinturería Rodeo Logo"
                      width={120}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                </div>
                
                {/* Company Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="mb-2">Pinturería Rodeo</h2>
                  <p className="texto-secundario mb-4">Mendoza, Argentina</p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="etiqueta etiqueta--fondo">
                      4 Sucursales
                    </div>
                    <div className="etiqueta etiqueta--fondo">
                      Pinturerías
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Testimonial */}
              <div className="flex items-start gap-4">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-tag border border-line bg-surface-alt">
                  <Image 
                    src="/images/pintureria.avif" 
                    alt="Cliente" 
                    width={64} 
                    height={64} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1">
                  <p className="enfasis mb-1">Leo Oscar Herrera</p>
                  <p className="etiqueta etiqueta--neutra mb-3">CEO & Fundador</p>
                  <p className="text-ink">
                    "Gracias a Nuvvora tuvimos 100% control de nuestros procesos desde un solo lugar"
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
                <p>Pinturería Rodeo necesitaba optimizar su operación diaria.</p>
                <p>Antes, gestionaban su catálogo de más de 320 productos mediante hojas de Excel que imprimían y enviaban a cada sucursal. Esto generaba grandes demoras y errores al actualizar precios o controlar el stock.</p>
                <p>Nuestro objetivo fue crear una plataforma digital unificada donde toda la gestión se realizara en línea y de forma segura.</p>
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
              <ul className="list-disc space-y-3 pl-6 text-ink marker:text-brand">
                <li>Eliminar el uso de papel y hojas de cálculo distribuidas manualmente.</li>
                <li>Asegurar que los precios se actualicen en tiempo real en las 4 sucursales.</li>
                <li>Facilitar el control de stock y generar alertas automáticas por faltantes.</li>
                <li>Permitir la creación de presupuestos con formato corporativo y envío digital.</li>
                <li>Integrar un sistema de atención con IA que respondiera consultas de clientes utilizando la misma base de datos del sistema.</li>
              </ul>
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
              <p className="mb-6 text-ink">
                Se construyó un sistema web a medida con login para 4 sucursales y 2 roles de usuario: administrador y sucursal.
                El sistema incluye:
              </p>

              <div className="space-y-6">
                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Productos</h3>
                  <p className="texto-secundario">Listado completo con buscador inteligente para encontrar artículos y precios al instante.</p>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Stock</h3>
                  <p className="texto-secundario">Cada sucursal carga su inventario, mientras que el administrador puede visualizar el stock total y recibe alertas automáticas por bajo nivel.</p>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Edición</h3>
                  <p className="texto-secundario">Panel exclusivo para administradores donde pueden actualizar precios de forma individual o masiva (por categoría o marca).</p>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Promociones</h3>
                  <p className="texto-secundario">Herramienta que aplica descuentos automáticamente sobre los productos seleccionados y los muestra en pantalla.</p>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Presupuestos</h3>
                  <p className="texto-secundario">Generador de presupuestos por sucursal, con variantes (litros, tipo de producto, forma de pago). El sistema crea un PDF con el logo y formato de la empresa.</p>
                </div>

                <div className="border-l-2 border-brand pl-6 py-2">
                  <h3 className="mb-2">Conversaciones</h3>
                  <p className="texto-secundario">Integración con WhatsApp Business + IA que responde consultas de clientes basándose en la base de datos del sistema. Los usuarios pueden tomar el control manualmente desde la plataforma.</p>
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
              <ul className="list-disc space-y-3 pl-6 text-ink marker:text-brand">
                <li>Eliminación total del uso de papel y Excel.</li>
                <li>Actualización automática de precios entre las 4 sucursales.</li>
                <li>Control de stock en tiempo real y notificaciones inteligentes.</li>
                <li>Generación de presupuestos instantánea y profesional.</li>
                <li>Atención automatizada al cliente mediante IA.</li>
              </ul>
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
              <div className="space-y-4 text-ink">
                <p>Pinturería Rodeo logró digitalizar completamente su operación interna y mejorar la velocidad de respuesta ante cambios de precios o stock.</p>
                <p>La empresa ahora ahorra tiempo, reduce errores y ofrece una atención más eficiente, tanto al público como entre sus sucursales.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PintureriaRodeoCase;
