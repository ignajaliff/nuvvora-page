"use client";

import { Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-20 border-t border-[#141416]/5 text-[#141416]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-light text-[#141416] mb-4 tracking-tighter">Nuvvora</h3>
            <p className="max-w-sm text-lg font-medium text-[#141416]/70">
              Sistemas de gestión empresarial a medida que transforman operaciones tradicionales en negocios eficientes.
            </p>
          </div>
          <div>
            <h4 className="text-[#141416] font-semibold mb-6">Navegación</h4>
            <ul className="space-y-4">
              {["Inicio", "Quiénes somos", "Casos de éxito", "Cómo trabajamos"].map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={() => {
                      const id = ["inicio", "features", "projects", "work"][i];
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:font-bold transition-all"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[#141416] font-semibold mb-6">Contacto</h4>
            <div className="space-y-4">
              <a href="tel:+5492615754512" className="flex items-center gap-3 hover:opacity-70 transition-all font-medium">
                <Phone className="w-5 h-5" />
                +54 9 2615754512
              </a>

            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-[#141416]/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-[#141416]/50">
          <p>© {new Date().getFullYear()} Nuvvora. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:underline">Privacidad</a>
            <a href="#" className="hover:underline">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
