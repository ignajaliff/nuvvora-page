"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { GridPattern } from "@/components/ui/grid-pattern";
import { cn } from "@/lib/utils";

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
              Digitalizamos la gestión completa de pinturerías
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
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
                      src="/images/rodeologo.png"
                      alt="Pinturería Rodeo Logo"
                      width={120}
                      height={60}
                      className="object-contain"
                    />
                  </div>
                </div>
                
                {/* Company Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Pinturería Rodeo</h2>
                  <p className="text-lg text-gray-600 mb-4">Mendoza, Argentina</p>
                  <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      4 Sucursales
                    </div>
                    <div className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">
                      Pinturerías
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Testimonial */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 bg-gray-100 flex-shrink-0">
                  <Image 
                    src="/images/pintureria.avif" 
                    alt="Cliente" 
                    width={64} 
                    height={64} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold mb-1">Leo Oscar Herrera</p>
                  <p className="text-sm text-gray-600 mb-3">CEO & Fundador</p>
                  <p className="text-gray-700 italic leading-relaxed">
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
            <div className="border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">Descripción general</h2>
              <div className="text-gray-700 leading-relaxed space-y-4 text-lg">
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
            <div className="border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">Desafío</h2>
              <ul className="list-disc pl-6 space-y-3 text-gray-700 text-lg leading-relaxed">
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
            <div className="border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">Solución desarrollada</h2>
              <p className="text-gray-700 leading-relaxed text-lg mb-6">
                Se construyó un sistema web a medida con login para 4 sucursales y 2 roles de usuario: administrador y sucursal.
                El sistema incluye:
              </p>

              <div className="space-y-6">
                <div className="border-l-4 border-gray-900 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Productos</h3>
                  <p className="text-gray-700">Listado completo con buscador inteligente para encontrar artículos y precios al instante.</p>
                </div>

                <div className="border-l-4 border-gray-700 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Stock</h3>
                  <p className="text-gray-700">Cada sucursal carga su inventario, mientras que el administrador puede visualizar el stock total y recibe alertas automáticas por bajo nivel.</p>
                </div>

                <div className="border-l-4 border-gray-900 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Edición</h3>
                  <p className="text-gray-700">Panel exclusivo para administradores donde pueden actualizar precios de forma individual o masiva (por categoría o marca).</p>
                </div>

                <div className="border-l-4 border-gray-700 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Promociones</h3>
                  <p className="text-gray-700">Herramienta que aplica descuentos automáticamente sobre los productos seleccionados y los muestra en pantalla.</p>
                </div>

                <div className="border-l-4 border-gray-900 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Presupuestos</h3>
                  <p className="text-gray-700">Generador de presupuestos por sucursal, con variantes (litros, tipo de producto, forma de pago). El sistema crea un PDF con el logo y formato de la empresa.</p>
                </div>

                <div className="border-l-4 border-gray-700 pl-6 py-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Conversaciones</h3>
                  <p className="text-gray-700">Integración con WhatsApp Business + IA que responde consultas de clientes basándose en la base de datos del sistema. Los usuarios pueden tomar el control manualmente desde la plataforma.</p>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">Resultado</h2>
              <ul className="list-disc pl-6 space-y-3 text-gray-700 text-lg leading-relaxed">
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
            <div className="border border-gray-200 rounded-xl p-8 bg-white/40 shadow-sm">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">Impacto</h2>
              <div className="text-gray-700 leading-relaxed space-y-4 text-lg">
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
