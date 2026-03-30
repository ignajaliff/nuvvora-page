"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

import {
  LifeBuoy,
  Palette,
  Server,
  Key,
  Code2,
  Menu,
  X
} from "lucide-react";

function NavItem({ label, targetId, isScrolled }: { label: string; targetId?: string; isScrolled: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative flex items-center text-sm font-medium transition-all duration-300",
        isScrolled ? "text-[#141416]" : "text-[#141416]/90"
      )}
    >
      <span className="relative z-10">{label}</span>
      {isHovered && (
        <motion.div
          layoutId="navHeader"
          className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
          style={{ backgroundImage: 'linear-gradient(90deg, #508B95, #8589B8)' }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          exit={{ opacity: 0, scaleX: 0 }}
        />
      )}
    </button>
  );
}

export const Hero = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const WHATSAPP_URL = "https://wa.me/5492615754512";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="inicio" className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-[#F5F5F7]">


      {/* Navigation */}
      <nav className="fixed top-8 left-0 right-0 z-[9999] transition-all duration-500">
        <div className="container mx-auto px-4 flex justify-center">
          <motion.div
            initial={false}
            animate={{
              width: isScrolled ? "auto" : "100%",
              paddingLeft: isScrolled ? "2rem" : "1.5rem",
              paddingRight: isScrolled ? "2rem" : "1.5rem",
              backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.7)" : "rgba(255, 255, 255, 0)",
              backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
              borderColor: isScrolled ? "rgba(0, 0, 0, 0.05)" : "rgba(0, 0, 0, 0)",
              boxShadow: isScrolled ? "0 10px 30px -10px rgba(0,0,0,0.1)" : "none",
            }}
            className={cn(
              "flex items-center justify-between py-3 rounded-full border transition-all duration-500",
              isScrolled ? "max-w-4xl" : "max-w-none"
            )}
          >
            <div className="flex items-center">
              <Image
                src="/images/nuvvora-logo.png"
                alt="Nuvvora Logo"
                width={120}
                height={40}
                className={cn("h-auto transition-all duration-500", isScrolled ? "w-24" : "w-[120px]")}
                priority
              />
            </div>

            <div className="hidden md:flex items-center space-x-10">
              <NavItem label="Inicio" targetId="inicio" isScrolled={isScrolled} />
              <NavItem label="Quiénes somos" targetId="features" isScrolled={isScrolled} />
              <NavItem label="Casos de éxito" targetId="projects" isScrolled={isScrolled} />
              <NavItem label="Cómo trabajamos" targetId="work" isScrolled={isScrolled} />
              <button
                onClick={() => window.open(WHATSAPP_URL, "_blank")}
                className={cn(
                  "h-10 px-6 rounded-full text-sm font-medium transition-all duration-500 relative group overflow-hidden",
                  isScrolled ? "bg-[#141416] text-[#F5F5F7]" : "bg-transparent text-[#141416] border border-[#141416]/10"
                )}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#508B95] to-[#8589B8] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 group-hover:text-white transition-colors">Contacto</span>
              </button>
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="h-6 w-6 text-black" />
            </button>
          </motion.div>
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
                onClick={() => { window.open(WHATSAPP_URL, "_blank"); setMobileMenuOpen(false); }}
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
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-[1.3] text-left max-w-4xl"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl font-light leading-[1.05] tracking-tight text-[#1E1E20]"
            >
              Sistematiza tu operación <br className="hidden xl:block" />
              con un <motion.span
                className="inline-block font-light"
                initial={{ backgroundPosition: "0% 50%" }}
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
                  initial={{ backgroundPosition: "0% 50%" }}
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
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 text-lg sm:text-xl leading-relaxed font-normal text-[#141416]/80"
            >
              Eliminá reprocesos, errores y horas perdidas en tareas manuales con software diseñado para tu negocio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12"
            >
              <button
                onClick={() => window.open(WHATSAPP_URL, "_blank")}
                className="h-14 px-10 rounded-full bg-[#141416] text-[#F5F5F7] font-medium transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-black/5"
              >
                Evaluar si este modelo encaja con tu empresa
              </button>
            </motion.div>
          </motion.div>

          {/* Right Side: Illustration (Visible on tablet and desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="hidden md:block flex-1 w-full max-w-xl relative lg:mt-16 lg:-translate-x-12"
          >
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

              {/* Logo Central with Minimal Multicolor Border */}
              <div className="relative z-30 group">
                <div
                  className="rounded-[2.5rem] p-[1.5px] w-[180px] h-[180px] flex items-center justify-center relative"
                  style={{ backgroundImage: 'linear-gradient(135deg, #dd7bbb, #d79f1e, #5a922c, #4c7894)' }}
                >
                  <div className="bg-[#141416] w-full h-full rounded-[2.4rem] flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                    <Image
                      src="/images/nuvvoralo.png"
                      alt="Nuvvora Logo"
                      width={144}
                      height={144}
                      className="w-[144px] h-auto relative z-10"
                    />
                  </div>
                </div>
              </div>

              {/* Circuit-style Connecting Lines Layer - Final precision elbows */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full z-10 pointer-events-none overflow-visible"
              >
                {/* Lines to floating cards (Precise connections with elbows) */}

                {/* 1. To Soporte (Up -> Elbow Right -> Dot) */}
                <path d="M 40 32 L 40 10 L 46 10" stroke="#141416" strokeWidth="0.15" fill="none" />

                {/* 2. To UX/UI (Right -> Up -> Right -> Dot) */}
                <path d="M 68 50 L 73 50 L 73 25 L 80 25" stroke="#141416" strokeWidth="0.15" fill="none" />

                {/* 3. To Infraestructura (Straight Right to Dot) */}
                <path d="M 68 50 L 80 50" stroke="#141416" strokeWidth="0.15" fill="none" />

                {/* 4. To Alquiler (Right -> Down -> Right -> Dot) */}
                <path d="M 68 50 L 73 50 L 73 75 L 80 75" stroke="#141416" strokeWidth="0.15" fill="none" />

                {/* 5. To Desarrollo (Down -> Elbow Right -> Dot) */}
                <path d="M 40 68 L 40 90 L 46 90" stroke="#141416" strokeWidth="0.15" fill="none" />
              </svg>

              {/* Cards Around */}
              <div className="absolute inset-0 z-20 pointer-events-none lg:translate-x-[15%]">
                {/* Top Center-Left */}
                <div className="absolute top-[8%] left-[50%] -translate-x-1/2 z-40 pointer-events-auto">
                  <div className="bg-[#141416] border border-white/10 shadow-xl px-6 py-2.5 rounded-xl flex items-center gap-3 hover:scale-110 transition-all group/float">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundImage: 'linear-gradient(135deg, #dd7bbb, #d79f1e, #5a922c, #4c7894)' }} /> {/* Multicolor Connection Point */}
                    <LifeBuoy className="w-4 h-4 text-white/70" />
                    <span className="text-xs font-bold text-white tracking-wide uppercase whitespace-nowrap">Soporte Técnico</span>
                  </div>
                </div>

                {/* Top Right */}
                <div className="absolute top-[25%] left-[78%] z-40 pointer-events-auto">
                  <div className="bg-[#141416] border border-white/10 shadow-xl px-6 py-2.5 rounded-xl flex items-center gap-3 hover:scale-110 transition-all group/float">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundImage: 'linear-gradient(135deg, #dd7bbb, #d79f1e, #5a922c, #4c7894)' }} />
                    <Palette className="w-4 h-4 text-white/70" />
                    <span className="text-xs font-bold text-white tracking-wide uppercase whitespace-nowrap">Diseño a Medida</span>
                  </div>
                </div>

                {/* Center Right */}
                <div className="absolute top-[50%] left-[78%] -translate-y-1/2 z-40 pointer-events-auto">
                  <div className="bg-[#141416] border border-white/10 shadow-xl px-6 py-2.5 rounded-xl flex items-center gap-3 hover:scale-110 transition-all group/float">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundImage: 'linear-gradient(135deg, #dd7bbb, #d79f1e, #5a922c, #4c7894)' }} />
                    <Server className="w-4 h-4 text-white/70" />
                    <span className="text-xs font-bold text-white tracking-wide uppercase whitespace-nowrap">Infraestructura Cloud</span>
                  </div>
                </div>

                {/* Bottom Right */}
                <div className="absolute top-[75%] left-[78%] z-40 pointer-events-auto">
                  <div className="bg-[#141416] border border-white/10 shadow-xl px-6 py-2.5 rounded-xl flex items-center gap-3 hover:scale-110 transition-all group/float">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundImage: 'linear-gradient(135deg, #dd7bbb, #d79f1e, #5a922c, #4c7894)' }} />
                    <Key className="w-4 h-4 text-white/70" />
                    <span className="text-xs font-bold text-white tracking-wide uppercase whitespace-nowrap">Plataforma Segura</span>
                  </div>
                </div>

                {/* Bottom Center-Left */}
                <div className="absolute bottom-[8%] left-[50%] -translate-x-1/2 z-40 pointer-events-auto">
                  <div className="bg-[#141416] border border-white/10 shadow-xl px-6 py-2.5 rounded-xl flex items-center gap-3 hover:scale-110 transition-all group/float">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundImage: 'linear-gradient(135deg, #dd7bbb, #d79f1e, #5a922c, #4c7894)' }} />
                    <Code2 className="w-4 h-4 text-white/70" />
                    <span className="text-xs font-bold text-white tracking-wide uppercase whitespace-nowrap">Mantenimiento Evolutivo</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
