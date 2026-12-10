"use client";

import { Reveal, Section } from "@/components/ui/section";

export const QuienesSomos = () => {
  return (
    // Sin fondo propio: la caja de luz azul ocupa el ancho del contenido.
    <Section labelledBy="quienes-titulo" className="py-0">
      <Reveal className="rounded-card-lg bg-luz-azul-grande px-6 py-14 text-center text-white shadow-luz-grande md:px-12 md:py-[88px]">
        <h2 id="quienes-titulo" className="mx-auto max-w-3xl font-normal text-white">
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
