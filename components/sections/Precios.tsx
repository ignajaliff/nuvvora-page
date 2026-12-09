"use client";

import { cn } from "@/lib/utils";
import { Completar } from "@/components/ui/completar";
import { Reveal, Section, SectionTitle } from "@/components/ui/section";

const planes = [
  { nombre: "Un módulo", precio: "350 USD", texto: "Para empezar por el proceso que más te duele", destacado: false },
  { nombre: "Tres módulos", precio: "700 USD", texto: "Para ordenar la operación completa", destacado: true },
  { nombre: "Módulo extra", precio: "250 USD", texto: "Cuando tu negocio pide algo más", destacado: false },
];

export const Precios = () => {
  return (
    <Section id="precios" alt labelledBy="precios-titulo">
      <SectionTitle id="precios-titulo" title="Cuánto cuesta, sin pedir presupuesto" />

      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {planes.map((p, i) => (
          <li key={p.nombre}>
            <Reveal
              delay={i * 0.08}
              className={cn(
                "tarjeta relative flex h-full flex-col p-6 md:p-8",
                // El plan recomendado se resalta con un marco del color de marca (sin mover el contenido).
                p.destacado && "border-brand outline outline-1 outline-brand"
              )}
            >
              <div className="flex min-h-[1.75rem] flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <h3>{p.nombre}</h3>
                {p.destacado && <span className="etiqueta etiqueta--fondo">Recomendado</span>}
              </div>
              <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="cifra text-[36px] md:text-[40px]">{p.precio}</span>
                <span className="texto-chico texto-secundario font-mono">al mes</span>
              </p>
              <p className="texto-secundario mt-5">{p.texto}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="texto-chico texto-secundario mx-auto mt-8 max-w-3xl md:mt-10 md:text-center">
        <ul className="space-y-2">
          <li>
            Puesta en marcha: <Completar>350 a 500</Completar> USD, una sola vez.
          </li>
          <li>Pago anual: 12 meses al precio de 10.</li>
          <li>Más de 300 usuarios: lo cotizamos a medida.</li>
        </ul>
        <p className="mx-auto mt-6 max-w-measure border-t border-line pt-6">
          Un módulo es un proceso completo de tu empresa, como pedidos, stock y precios, o sueldos, con todas sus
          pantallas.
        </p>
      </Reveal>
    </Section>
  );
};
