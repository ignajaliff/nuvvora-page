"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { WhatsAppButton } from "@/components/ui/section";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Arriba de todo solo se ve el logo, centrado y sin tarjeta. Al bajar más de 24 px aparece la tarjeta flotante,
  // el logo se desliza a la izquierda y se muestran el menú (escritorio) o la hamburguesa (celular).
  const [conScroll, setConScroll] = useState(false);

  useEffect(() => {
    const alBajar = () => setConScroll(window.scrollY > 24);
    alBajar();
    window.addEventListener("scroll", alBajar, { passive: true });
    return () => window.removeEventListener("scroll", alBajar);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50">
        <nav
          aria-label="Principal"
          className={cn(
            "contenedor relative flex h-nav items-center justify-end gap-6 border transition-[max-width,border-radius,background-color,box-shadow,transform,padding] duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)]",
            conScroll
              ? "w-[calc(100%-20px)] max-w-[calc(var(--container-max)+16px)] translate-y-[10px] rounded-flotante border-black/[.06] bg-white/[.82] px-[18px] shadow-flotante backdrop-blur-[14px] backdrop-saturate-[1.4]"
              : "max-w-[calc(var(--container-max)+2*var(--container-padding))] border-transparent bg-transparent"
          )}
        >
          {/* El logo va posicionado aparte para poder deslizarlo del centro a la izquierda. Con scroll queda a 10 px:
              los 18 px de margen de la tarjeta menos los 8 px de aire que trae el archivo del logo. */}
          <a
            href="#inicio"
            aria-label="Nuvvora, ir al inicio"
            className={cn(
              "absolute top-1/2 flex-shrink-0 -translate-y-1/2 transition-[left,transform] duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)]",
              conScroll ? "left-[10px] translate-x-0" : "left-1/2 -translate-x-1/2"
            )}
          >
            <Image
              src="/images/nuvvora_logo.png"
              alt="Nuvvora Logo"
              width={120}
              height={45}
              className="h-auto w-[108px] md:w-[120px]"
              priority
            />
          </a>

          {/* Menú y hamburguesa: ocultos arriba de todo (invisible también los saca del recorrido con teclado). */}
          <div
            className={cn(
              "hidden items-center gap-6 transition-[opacity,visibility,transform] duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)] md:flex lg:gap-9",
              conScroll ? "visible translate-x-0 opacity-100" : "invisible translate-x-3 opacity-0"
            )}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="texto-chico font-medium text-ink-2 transition-colors hover:text-brand-dark"
              >
                {item.label}
              </a>
            ))}
            <WhatsAppButton size="chico" className="whitespace-nowrap">
              Ver una demo
            </WhatsAppButton>
          </div>

          <button
            type="button"
            className={cn(
              "flex h-10 w-10 items-center justify-center text-icono transition-[opacity,visibility,transform] duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)] md:hidden",
              conScroll ? "visible translate-x-0 opacity-100" : "invisible translate-x-3 opacity-0"
            )}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="h-[22px] w-[22px]" strokeWidth={1.8} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="menu-movil"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-[10px] z-[60] flex flex-col overflow-auto rounded-flotante bg-white/[.97] shadow-menu-movil backdrop-blur-[14px] md:hidden"
          >
            <div className="contenedor flex h-nav flex-shrink-0 items-center justify-between border-b border-line">
              <Image
                src="/images/nuvvora_logo.png"
                alt="Logo"
                width={120}
                height={45}
                className="-ml-2 h-auto w-[108px]"
              />
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center text-icono"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Cerrar menú"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="contenedor flex flex-1 flex-col pb-8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="border-b border-line py-5 font-heading text-h3 font-normal text-ink"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <WhatsAppButton className="mt-8 w-full">Ver una demo</WhatsAppButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
