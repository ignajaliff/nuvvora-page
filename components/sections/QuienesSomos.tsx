"use client";

import { Reveal, Section } from "@/components/ui/section";

export const QuienesSomos = () => {
  return (
    <Section labelledBy="quienes-titulo" className="bg-brand">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 id="quienes-titulo" className="font-bold text-white">
          Somos el equipo técnico de tu empresa
        </h2>
        <p className="parrafo mx-auto mt-5 font-normal text-white md:mt-6">
          No te entregamos un programa y desaparecemos. Primero ordenamos tus procesos con vos; después los convertimos
          en un sistema, lo mantenemos y lo cambiamos cuando tu negocio cambia. El riesgo del desarrollo lo corremos
          nosotros.
        </p>
      </Reveal>
    </Section>
  );
};
