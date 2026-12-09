"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/site";
import { WhatsAppButton } from "@/components/ui/section";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-surface">
        <nav aria-label="Principal" className="contenedor flex h-nav items-center justify-between gap-6">
          <a href="#inicio" className="flex-shrink-0" aria-label="Nuvvora, ir al inicio">
            <Image
              src="/images/nuvvora_logo.png"
              alt="Nuvvora Logo"
              width={120}
              height={45}
              className="-ml-2 h-auto w-[108px] md:w-[120px]"
              priority
            />
          </a>

          <div className="hidden items-center gap-6 md:flex lg:gap-9">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="texto-chico font-medium text-ink transition-colors hover:text-brand-dark"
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
            className="flex h-10 w-10 items-center justify-center text-ink md:hidden"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="h-6 w-6" />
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
            className="fixed inset-0 z-[60] flex flex-col bg-surface md:hidden"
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
                className="flex h-10 w-10 items-center justify-center text-ink"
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
                  className="border-b border-line py-5 font-heading text-h3 font-semibold text-ink"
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
