"use client";

import { X, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export const ContactModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="relative bg-white border border-black rounded-2xl p-6 sm:p-8 max-w-md w-full mx-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-black hover:scale-110 transition-all font-bold"
        >
          <X className="w-6 h-6" />
        </button>

        <h3 className="text-xl sm:text-2xl font-bold text-black mb-2">¿Cómo prefieres contactarnos?</h3>
        <p className="text-sm sm:text-base text-black/80 mb-6 font-medium">Elige la opción que más te convenga</p>

        <div className="space-y-3">
          <a
            href="https://calendly.com/ignaciojaliff29/explora-soluciones-de-ia-para-tu-empresa"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between w-full p-4 rounded-xl bg-white border border-black hover:bg-black hover:text-white transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-black flex items-center justify-center bg-black text-white group-hover:bg-white group-hover:text-black transition-colors">
                1
              </div>
              <div className="text-left">
                <p className="font-bold">Agendar llamada</p>
                <p className="text-sm opacity-80">Programa una reunión</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5" />
          </a>

          <a
            href="https://wa.me/message/26P3AWFYH4JSL1"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between w-full p-4 rounded-xl bg-white border border-black hover:bg-black hover:text-white transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-black flex items-center justify-center bg-black text-white group-hover:bg-white group-hover:text-black transition-colors">
                2
              </div>
              <div className="text-left">
                <p className="font-bold">WhatsApp</p>
                <p className="text-sm opacity-80">Chatea con nosotros</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};
