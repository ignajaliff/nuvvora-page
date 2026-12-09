"use client";

// Tres situaciones de partida. Cada tarjeta es un enlace completo que abre WhatsApp con su propio mensaje.

import { ArrowRight } from "lucide-react";
import { whatsappConMensaje } from "@/lib/site";
import { Reveal, Section } from "@/components/ui/section";

const situaciones = [
  {
    titulo: "Todo funciona con Excel y WhatsApp",
    texto:
      "Cada dato se escribe varias veces, nadie sabe cuál es la versión que vale y, si falta una persona, el proceso se frena.",
    enlace: "De las planillas a un sistema",
    mensaje: "Hola, hoy manejamos todo con Excel y WhatsApp y quiero ver cómo sería con un sistema.",
  },
  {
    titulo: "El sistema que compraste no se adapta",
    texto:
      "Pagás por un programa que cubre la mitad de tu trabajo. El resto lo seguís resolviendo con planillas, mensajes y memoria.",
    enlace: "Cuando el sistema hecho llega a su límite",
    mensaje: "Hola, tenemos un sistema que no se adapta a cómo trabajamos y quiero ver una alternativa.",
  },
  {
    titulo: "Lo que armaste por tu cuenta ya no alcanza",
    texto:
      "Lo hiciste vos, un conocido o una herramienta de IA. Funciona, pero solo una persona lo entiende, nadie lo mantiene y da miedo tocarlo.",
    enlace: "De algo casero a un sistema con respaldo",
    mensaje: "Hola, armamos algo por nuestra cuenta y ya no nos alcanza. Quiero ver cómo seguir.",
  },
];

export const Problema = () => {
  return (
    <Section labelledBy="problema-titulo">
      {/* Encabezado alineado a la izquierda, sobre el borde de la primera tarjeta. */}
      <Reveal className="mb-10 max-w-3xl md:mb-14">
        <h2 id="problema-titulo">Tres situaciones desde las que nos llaman</h2>
      </Reveal>

      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {situaciones.map((s, i) => (
          <li key={s.titulo}>
            <Reveal delay={i * 0.08} className="h-full">
              <a
                href={whatsappConMensaje(s.mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="tarjeta group flex h-full flex-col p-6 transition-colors duration-200 hover:border-brand md:p-8"
              >
                <h3>{s.titulo}</h3>
                <p className="texto-secundario mt-3 flex-1">{s.texto}</p>
                {/* La flecha va pegada a la última palabra, también cuando el enlace ocupa dos líneas. */}
                <span className="texto-chico mt-6 font-medium text-brand-dark">
                  {s.enlace}
                  {" "}
                  <ArrowRight
                    className="inline h-4 w-4 align-[-0.2em] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Frase de cierre: centrada, con la línea azul a ambos lados. */}
      <Reveal className="mx-auto mt-8 max-w-xl border-x-2 border-brand bg-brand-light px-6 py-5 text-center md:mt-10 md:px-8 md:py-6">
        <p className="font-heading text-[17px] font-semibold leading-snug text-ink md:text-[19px]">
          No es un problema de tu gente.
          <br />
          Es que la información está repartida.
        </p>
      </Reveal>
    </Section>
  );
};
