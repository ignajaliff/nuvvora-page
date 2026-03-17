"use client";

import { Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

export const WorkModel = () => {
  return (
    <section id="work" className="py-24 md:py-32 bg-white text-black overflow-hidden border-t border-black">
      <div className="container mx-auto px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6" style={{ color: '#000000', opacity: 1 }}>
              Un modelo pensado para empresas, no para proyectos sueltos
            </h2>
            <p className="text-xl font-bold" style={{ color: '#000000', opacity: 1 }}>
              "Tu sistema no es una entrega. Es una pieza crítica de tu operación."
            </p>
          </div>

          <div className="overflow-x-auto mb-16 border border-black rounded-3xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-black bg-black text-white">
                  <th className="py-6 px-4 font-medium"></th>
                  <th className="py-6 px-4 text-xl font-bold">Desarrollo tradicional</th>
                  <th className="py-6 px-4 text-xl font-bold">Nuestro modelo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black font-semibold">
                {[
                  ["Pago inicial", "Sistema cerrado y estático", "Sistema vivo y actualizado"],
                  ["Personalización", "Dependencia de proveedores externos", "Continuidad sin fricción técnica"],
                  ["Mantenimiento", "Costo extra por cada pedido o error", "Evolución incluida en el servicio"],
                  ["Seguridad", "Bajo tu riesgo y responsabilidad", "Absorbemos la responsabilidad total"],
                  ["Costos", "Inversión alta con sorpresas", "Cuota mensual fija, cero sorpresas"]
                ].map(([f, t, n], idx) => (
                  <tr key={idx} className="group hover:bg-black/5 transition-colors">
                    <td className="py-6 px-4 text-black font-bold border-r border-black">{f}</td>
                    <td className="py-6 px-4 text-black border-r border-black">{t}</td>
                    <td className="py-6 px-4 font-black text-black">{n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-12 p-8 md:p-12 rounded-[2.5rem] bg-white border border-black">
            <div className="flex-1">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-black text-white">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-black">Responsabilidad técnica delegada</h3>
              </div>
              <p className="text-black text-lg leading-relaxed font-medium">
                Con nuestro enfoque mensual, no comprás software: transferís la complejidad técnica. 
                Nos encargamos de que todo funcione, esté seguro y escale, para que vos solo te ocupes de hacer crecer tu negocio.
              </p>
            </div>
            
            <a 
              href="https://wa.me/5492615754512"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 rounded-full bg-black text-white font-bold text-lg hover:scale-105 transition-all duration-300 whitespace-nowrap border border-black"
            >
              Agendá una demo personalizada
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
