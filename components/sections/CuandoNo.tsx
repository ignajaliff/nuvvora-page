"use client";

// Bloque sobrio, sin colores de alerta.

import { Reveal, Section, SectionTitle } from "@/components/ui/section";

const casos = [
  { si: "Si trabajás solo:", entonces: "te alcanza con un programa de pocos dólares al mes." },
  {
    si: "Si solo necesitás facturar o llevar una agenda simple:",
    entonces: "ya hay productos hechos que lo resuelven bien.",
  },
  {
    si: "Si todavía no tenés claro cómo es tu proceso:",
    entonces: "primero ordenalo en papel. Te podemos ayudar con eso.",
  },
];

export const CuandoNo = () => {
  return (
    <Section labelledBy="cuando-no-titulo">
      <SectionTitle id="cuando-no-titulo" title="Cuándo no te conviene un sistema a medida" />

      <Reveal className="tarjeta mx-auto max-w-3xl p-6 md:p-10">
        <ul className="divide-y divide-line">
          {casos.map((c) => (
            <li key={c.si} className="texto-secundario py-5 first:pt-0">
              <strong className="enfasis">{c.si}</strong> {c.entonces}
            </li>
          ))}
        </ul>
        <p className="enfasis border-t border-line pt-6">
          Si un sistema hecho cubre casi todo lo que necesitás, compralo. Nosotros entramos cuando ninguno se adapta.
        </p>
      </Reveal>
    </Section>
  );
};
