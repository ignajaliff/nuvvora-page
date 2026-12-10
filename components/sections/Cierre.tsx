"use client";

import { MessageCircle } from "lucide-react";
import { Reveal, Section, WhatsAppButton } from "@/components/ui/section";

export const Cierre = () => {
  return (
    <Section id="contacto" labelledBy="cierre-titulo">
      <Reveal className="tarjeta tarjeta--oscura px-6 py-12 text-center md:px-16 md:py-20">
        <h2 id="cierre-titulo" className="mx-auto max-w-3xl text-white">
          Contanos qué proceso te tiene trabado
        </h2>
        <p className="parrafo texto-secundario mx-auto mt-5 md:mt-6">
          En 30 minutos te decimos si un sistema a medida te conviene. Si te conviene, te lo mostramos funcionando antes
          de que pagues.
        </p>
        <WhatsAppButton size="grande" variante="azul" className="mt-8 w-full sm:w-auto md:mt-10">
          <MessageCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
          Hablar por WhatsApp
        </WhatsAppButton>
      </Reveal>
    </Section>
  );
};
