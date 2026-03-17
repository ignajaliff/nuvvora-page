"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ContactModal } from "./ContactModal";
import {
  LifeBuoy,
  Palette,
  Server,
  Key,
  Code2,
  Menu,
  X
} from "lucide-react";

function NavItem({ label, targetId }: { label: string; targetId?: string }) {
  const handleClick = () => {
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <button onClick={handleClick} className="flex items-center text-sm font-medium text-[#141416] hover:opacity-70 transition-all">
      <span>{label}</span>
    </button>
  );
}

export const Hero = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="inicio" className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#F5F5F7]">
      <AnimatePresence>
        {contactModalOpen && (
          <ContactModal isOpen={contactModalOpen} onClose={() => setContactModalOpen(false)} />
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-6 left-0 right-0 z-[9999] transition-all duration-300">
        <div className="container mx-auto px-4">
          <div
            className={`flex items-center justify-between px-6 py-3 rounded-full border border-black/10 backdrop-blur-md transition-all duration-300 ${isScrolled ? 'bg-white/80' : 'bg-transparent'}`}
          >
            <div className="flex items-center">
              <Image
                src="/images/nuvvora-logo.png"
                alt="Nuvvora Logo"
                width={120}
                height={40}
                className="h-auto w-24 sm:w-[120px]"
                priority
              />
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <NavItem label="Inicio" targetId="inicio" />
              <NavItem label="Quiénes somos" targetId="features" />
              <NavItem label="Casos de éxito" targetId="projects" />
              <NavItem label="Cómo trabajamos" targetId="work" />
              <button
                onClick={() => setContactModalOpen(true)}
                className="h-10 px-6 rounded-full bg-[#141416] text-[#F5F5F7] text-sm font-medium transition-all duration-300 hover:opacity-90"
              >
                Contacto
              </button>
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="h-6 w-6 text-black" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-[10000] bg-white p-6 md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <Image src="/images/nuvvora-logo.png" alt="Logo" width={100} height={33} />
              <button onClick={() => setMobileMenuOpen(false)}><X className="h-6 w-6" /></button>
            </div>
            <div className="flex flex-col space-y-6">
              {["Inicio", "Quiénes somos", "Casos de éxito", "Cómo trabajamos"].map((item, i) => (
                <button
                  key={i}
                  className="text-2xl font-semibold text-left border-b border-black pb-4"
                  onClick={() => {
                    const id = ["inicio", "features", "projects", "work"][i];
                    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => { setContactModalOpen(true); setMobileMenuOpen(false); }}
                className="w-full py-4 rounded-xl bg-black text-white font-bold text-lg"
              >
                Contacto
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Content */}
      <div className="container mx-auto px-4 py-32 relative z-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Left Side: Text Content */}
          <div className="flex-[1.3] text-left max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl font-light leading-[1.05] tracking-tight text-[#141416]">
              Sistematiza tu operación <br className="hidden xl:block" />
              con un <motion.span
                className="inline-block font-light"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  backgroundImage: 'linear-gradient(135deg, #508B95 0%, #62A4B0 30%, #8589B8 50%, #8589B8 70%, #6A70A0 100%)',
                  backgroundSize: '200% 100%',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                software a medida
              </motion.span> <br className="hidden xl:block" />
              por una <span className="relative inline-flex items-center group">
                <motion.span
                  className="relative inline-block font-light"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                  }}
                  transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{
                    backgroundImage: 'linear-gradient(135deg, #2D5841 0%, #528E73 30%, #9E9C7E 50%, #9E9C7E 70%, #41604D 100%)',
                    backgroundSize: '200% 100%',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  suscripción mensual.
                </motion.span>
                <div className="absolute -bottom-1 left-0 w-full h-[1px] bg-black/20" />
              </span>
            </h1>
            <p className="mt-8 text-lg sm:text-xl leading-relaxed font-normal text-[#141416]/80">
              Eliminá reprocesos, errores y horas perdidas en tareas manuales con software diseñado para tu negocio.
            </p>

            <div className="mt-12">
              <button
                onClick={() => setContactModalOpen(true)}
                className="h-14 px-10 rounded-full bg-[#141416] text-[#F5F5F7] font-medium transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-black/5"
              >
                Evaluar si este modelo encaja con tu empresa
              </button>
            </div>
          </div>

          {/* Right Side: Illustration */}
          <div className="flex-1 w-full max-w-xl relative lg:mt-16 lg:-translate-x-12">
            <div className="relative aspect-square flex items-center justify-center">
              {/* Grid Background */}
              <div
                className="absolute inset-[-45%] pointer-events-none opacity-40"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, #A5F3FC 1px, transparent 1px),
                    linear-gradient(to bottom, #A5F3FC 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                  maskImage: 'radial-gradient(circle at center, black 30%, transparent 80%)',
                  WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 80%)',
                  zIndex: 5
                }}
              />

              {/* Logo Central (Centered and Larger) */}
              <div
                className="z-30 p-[3px] rounded-[2.5rem] shadow-2xl shadow-black/5 flex items-center justify-center w-[180px] h-[180px] relative bg-[#141416]"
                style={{
                  backgroundImage: 'linear-gradient(45deg, #D4D8F8, #A5F3FC, #D0EBFC, #A5F3FC)',
                  backgroundOrigin: 'border-box',
                  backgroundClip: 'padding-box, border-box',
                  border: '2px solid transparent'
                }}
              >
                <div className="bg-[#141416] w-full h-full rounded-[2.4rem] flex items-center justify-center">
                  <Image
                    src="/images/nuvvoralo.png"
                    alt="Nuvvora Logo"
                    width={144}
                    height={144}
                    className="w-[144px] h-auto"
                  />
                </div>
              </div>

              {/* Cards Around (Without Lines) */}
              <div className="absolute inset-0 z-20 pointer-events-none lg:translate-x-[15%]">
                {/* SVG Lines Removed */}
                {/* Cards shifted Right from the Logo */}
                {/* Top Center-Left relative to Flow */}
                <div className="absolute top-[8%] left-[50%] -translate-x-1/2 z-40 pointer-events-auto">
                  <div className="bg-white border border-black/5 shadow-md px-4 py-1.5 rounded-lg flex items-center gap-2 hover:scale-105 transition-transform">
                    <LifeBuoy className="w-3.5 h-3.5 text-[#141416]" />
                    <span className="text-[10px] font-bold text-[#141416]">Soporte</span>
                  </div>
                </div>

                {/* Top Right */}
                <div className="absolute top-[25%] left-[85%] z-40 pointer-events-auto">
                  <div className="bg-white border border-black/5 shadow-md px-4 py-1.5 rounded-lg flex items-center gap-2 hover:scale-105 transition-transform">
                    <Palette className="w-3.5 h-3.5 text-[#141416]" />
                    <span className="text-[10px] font-bold text-[#141416]">UX/UI</span>
                  </div>
                </div>

                {/* Center Right */}
                <div className="absolute top-[50%] left-[85%] -translate-y-1/2 z-40 pointer-events-auto">
                  <div className="bg-white border border-black/5 shadow-md px-4 py-1.5 rounded-lg flex items-center gap-2 hover:scale-105 transition-transform">
                    <Server className="w-3.5 h-3.5 text-[#141416]" />
                    <span className="text-[10px] font-bold text-[#141416]">Infraestructura</span>
                  </div>
                </div>

                {/* Bottom Right */}
                <div className="absolute top-[75%] left-[85%] z-40 pointer-events-auto">
                  <div className="bg-white border border-black/5 shadow-md px-4 py-1.5 rounded-lg flex items-center gap-2 hover:scale-105 transition-transform">
                    <Key className="w-3.5 h-3.5 text-[#141416]" />
                    <span className="text-[10px] font-bold text-[#141416]">Alquiler</span>
                  </div>
                </div>

                {/* Bottom Center-Left */}
                <div className="absolute bottom-[8%] left-[50%] -translate-x-1/2 z-40 pointer-events-auto">
                  <div className="bg-white border border-black/5 shadow-md px-4 py-1.5 rounded-lg flex items-center gap-2 hover:scale-105 transition-transform">
                    <Code2 className="w-3.5 h-3.5 text-[#141416]" />
                    <span className="text-[10px] font-bold text-[#141416]">Desarrollo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
