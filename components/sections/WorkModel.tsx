"use client";

import { Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

export const WorkModel = () => {
  return (
    <section id="work" className="py-24 md:py-32 text-[#141416] overflow-hidden border-t border-[#141416]/5">
      <div className="container mx-auto px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light mb-6 tracking-tight text-[#141416]">
              Un modelo pensado para empresas, no para proyectos sueltos
            </h2>
            <p className="text-xl font-medium text-[#141416]/70">
              "Tu sistema no es una entrega. Es una pieza crítica de tu operación."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-16 border border-[#141416]/5 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl shadow-black/5 relative group/table"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#508B95]/5 to-[#8589B8]/5 opacity-0 group-hover/table:opacity-100 transition-opacity pointer-events-none" />
            <div className="overflow-x-auto sm:overflow-x-visible">
              <div className="min-w-[450px] sm:min-w-0 sm:w-full transform origin-top-left scale-[0.8] sm:scale-100 w-[125%] sm:w-full">
                <table className="w-full text-left bg-white relative z-10">
                  <thead>
                    <tr className="border-b border-[#141416]/5 text-[#F5F5F7]" style={{ backgroundImage: 'linear-gradient(135deg, #141416 0%, #2A2A30 100%)' }}>
                      <th className="py-4 md:py-6 px-4 md:px-6 font-medium"></th>
                      <th className="py-4 md:py-6 px-4 md:px-6 text-lg md:text-xl font-light">Desarrollo tradicional</th>
                      <th className="py-4 md:py-6 px-4 md:px-6 text-lg md:text-xl font-light relative">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#dd7bbb] via-[#d79f1e] to-[#4c7894] font-light">
                          Nuestro modelo
                        </span>
                        <div className="absolute bottom-0 left-0 w-full h-[2px]" style={{ backgroundImage: 'linear-gradient(90deg, transparent, #508B95, transparent)' }} />
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#141416]/5">
                    {[
                      ["Desarrollo", "Sistema cerrado y estático", "Sistema vivo y actualizado"],
                      ["Personalización", "Dependencia de proveedores externos", "Continuidad sin fricción técnica"],
                      ["Mantenimiento", "Costo extra por cada pedido o error", "Evolución incluida en el servicio"],
                      ["Seguridad", "Bajo tu riesgo y responsabilidad", "Absorbemos la responsabilidad total"],
                      ["Costos", "Inversión alta con sorpresas", "Cuota mensual fija, cero sorpresas"]
                    ].map(([f, t, n], idx) => (
                      <tr key={idx} className="group transition-colors border-b border-[#141416]/5 last:border-0 hover:bg-[#F5F5F7]/50">
                        <td className="py-4 md:py-6 px-4 md:px-6 text-[#141416] font-bold border-r border-[#141416]/5">{f}</td>
                        <td className="py-4 md:py-6 px-4 md:px-6 text-[#141416]/60 border-r border-[#141416]/5">{t}</td>
                        <td className="py-4 md:py-6 px-4 md:px-6 font-light text-[#141416] bg-[#508B95]/[0.02]">{n}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-between gap-12 p-10 md:p-16 rounded-[3rem] bg-white border border-[#141416]/5 shadow-2xl shadow-black/5"
          >
            <div className="flex-1">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-[#141416] text-[#F5F5F7]">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold text-[#141416]">Responsabilidad técnica delegada</h3>
              </div>
              <p className="text-[#141416]/70 text-lg leading-relaxed font-medium">
                Con nuestro enfoque mensual, no comprás software: transferís la complejidad técnica.
                Nos encargamos de que todo funcione, esté seguro y escale, para que vos solo te ocupes de hacer crecer tu negocio.
              </p>
            </div>

            <a
              href="https://wa.me/5492615754512"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 rounded-full text-[#F5F5F7] font-semibold text-lg hover:scale-105 transition-all duration-300 whitespace-nowrap shadow-xl shadow-black/10"
              style={{ backgroundImage: 'linear-gradient(135deg, #141416 0%, #2A2A30 100%)' }}
            >
              Consultar por WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
