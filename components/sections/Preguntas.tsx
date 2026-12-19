"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionTitle } from "@/components/ui/section";

const preguntas = [
  {
    p: "¿El sistema es mío?",
    r: "Tus datos son siempre tuyos y los podés exportar gratis cuando quieras. A partir del mes 24 podés comprar el sistema completo.",
  },
  {
    p: "¿Qué pasa si dejo de pagar?",
    r: "Te entregamos todos tus datos en un formato que podés abrir en cualquier programa.",
  },
  {
    p: "¿Y si ustedes desaparecen?",
    r: "Por contrato, si dejamos de prestar el servicio te entregamos el código sin costo.",
  },
  {
    p: "¿Cuánto tarda?",
    r: "El primer módulo, 3 semanas desde que nos pasás tu información.",
  },
  {
    p: "¿Tengo que saber de tecnología?",
    r: "No. Nos contás cómo trabajás y nosotros hacemos el resto.",
  },
  {
    p: "¿Y si mi equipo no lo usa?",
    r: "La capacitación está incluida: videos, guías y una reunión con tu equipo. Y si tu primer módulo no está funcionando en 3 semanas, te devolvemos la puesta en marcha.",
  },
  {
    p: "¿Qué pasa cuando mi negocio cambia?",
    r: "Los ajustes sobre lo ya construido están incluidos. Un proceso nuevo es un módulo nuevo, con precio confirmado antes de empezar.",
  },
  {
    p: "¿Hay permanencia?",
    r: "Seis meses desde que empezás a pagar la cuota mensual. Después, mes a mes.",
  },
];

export const Preguntas = () => {
  // Una sola pregunta abierta por vez.
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <Section id="preguntas" alt labelledBy="preguntas-titulo">
      {/* Sección centrada: título y lista (una de las dos excepciones; el resto de los títulos va a la izquierda). */}
      <SectionTitle id="preguntas-titulo" title="Preguntas frecuentes" className="mx-auto text-center" />

      <Reveal className="mx-auto grid max-w-3xl gap-3">
        {preguntas.map((item, i) => {
          const activa = abierta === i;
          return (
            <div key={item.p} className="tarjeta bg-surface">
              <h3>
                <button
                  type="button"
                  id={`pregunta-${i}`}
                  aria-expanded={activa}
                  aria-controls={`respuesta-${i}`}
                  onClick={() => setAbierta(activa ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6"
                >
                  {item.p}
                  <span
                    className={cn(
                      "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-tag border transition-colors duration-200",
                      activa ? "border-oscuro bg-oscuro text-white" : "border-line-strong text-ink"
                    )}
                  >
                    <Plus
                      className={cn("h-4 w-4 transition-transform duration-200", activa && "rotate-45")}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </h3>
              <div
                id={`respuesta-${i}`}
                role="region"
                aria-labelledby={`pregunta-${i}`}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out",
                  activa ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className={cn("overflow-hidden", !activa && "invisible")}>
                  <p className="parrafo texto-secundario px-5 pb-5 md:px-6 md:pb-6">{item.r}</p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
};
