"use client";

// Cuatro pasos en línea de tiempo: vertical en celular, horizontal en escritorio.

import { Reveal, Section, SectionTitle } from "@/components/ui/section";

const pasos = [
  {
    titulo: "Charla de 30 minutos",
    texto: "Nos contás qué proceso te da más problemas. Si no te conviene un sistema a medida, te lo decimos.",
  },
  {
    titulo: "Demo gratis con tu problema",
    texto: "Traés tu Excel y ves cómo quedaría, antes de pagar nada.",
  },
  {
    titulo: "Primer módulo en 3 semanas",
    texto: "Empezamos por un solo proceso.",
  },
  {
    titulo: "Crece con tu negocio",
    texto: "Cuando necesitás otro proceso, se suma un módulo. No se paga otro desarrollo.",
  },
];

export const ComoFunciona = () => {
  return (
    <Section id="como-funciona" labelledBy="como-titulo">
      <SectionTitle id="como-titulo" title="De la primera charla al sistema en uso" />

      <ol className="grid gap-4 xl:grid-cols-4 xl:gap-6">
        {pasos.map((p, i) => (
          <li key={p.titulo} className="relative flex gap-4 xl:flex-col xl:gap-5">
            {/* Tramo de la línea hasta el paso siguiente */}
            {i < pasos.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -bottom-4 left-5 top-10 w-px -translate-x-1/2 bg-line-strong xl:bottom-auto xl:left-10 xl:top-5 xl:h-px xl:w-[calc(100%-1rem)] xl:translate-x-0"
              />
            )}
            <span className="cifra-doto relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-tag bg-oscuro text-[15px] text-white">
              {String(i + 1).padStart(2, "0")}
            </span>
            <Reveal delay={i * 0.06} className="tarjeta flex-1 p-6">
              <h3>{p.titulo}</h3>
              <p className="texto-chico texto-secundario mt-3">{p.texto}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <p className="texto-chico texto-secundario mx-auto mt-8 max-w-measure text-center md:mt-10">
        De tu parte: una hora para la demo y una hora con tu equipo después de la entrega.
      </p>
    </Section>
  );
};
