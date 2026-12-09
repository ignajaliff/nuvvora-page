"use client";

// Tabla de cuatro opciones (fondo blanco); la fila de Nuvvora va resaltada con el color de marca.
// En celular se convierte en cuatro tarjetas.

import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionTitle } from "@/components/ui/section";

type Celda = ReactNode;

const columnas = ["Pago inicial", "Costo mensual", "Se adapta a tu forma de trabajar", "Riesgo"];

/** Logo de Nuvvora (el mismo del menú) para la celda de riesgo. */
const LogoNuvvora = (
  <Image src="/images/nuvvora_logo.png" alt="Nuvvora" width={120} height={45} className="-ml-1.5 h-auto w-[92px] max-w-none" />
);

const opciones: { nombre: string; celdas: Celda[]; nuvvora?: boolean }[] = [
  {
    nombre: "Desarrollo tradicional",
    celdas: [
      "5.000 USD - 50.000 USD antes de ver nada",
      "Contrato de mantenimiento mensual + tarifas por hora para cambios",
      "Solo si se definió todo bien al inicio",
      "Vos",
    ],
  },
  {
    nombre: "Contratar un programador",
    celdas: [
      "Búsqueda y adaptación",
      "2.000 a 4.500 USD de sueldo, todos los meses",
      "Mientras esa persona se quede en la empresa",
      "Vos",
    ],
  },
  {
    nombre: "Sistema SaaS comercial",
    celdas: [
      "Licencia, despliegue",
      "Tarifa de licencia por usuario, más una por cada herramienta adicional",
      "Muchas funciones que nadie usa y pocas donde importan. Lo que falta se cubre con más herramientas, y algunos requisitos de tu negocio no se pueden resolver.",
      "Vos",
    ],
  },
  {
    nombre: "Nuvvora",
    nuvvora: true,
    celdas: [
      "500 USD de puesta en marcha, una sola vez",
      "350 USD, todo incluido, sin cobrar por usuario",
      "Exactamente tu proceso, incluyendo casos excepcionales: un solo sistema en lugar de varias herramientas",
      LogoNuvvora,
    ],
  },
];

/** Todo el contenido de la tabla usa el tamaño y el color de los textos de descripción. */
function ContenidoCelda({ celda }: { celda: Celda }) {
  return <span className="texto-chico texto-secundario block">{celda}</span>;
}

export const Comparacion = () => {
  return (
    <Section labelledBy="comparacion-titulo">
      <SectionTitle id="comparacion-titulo" title="Tus cuatro opciones, lado a lado" className="mx-0 text-left" />

      {/* Escritorio: tabla */}
      <Reveal className="tarjeta hidden overflow-hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-surface-alt align-bottom">
              <td className="w-[20%] px-6 py-4" />
              {columnas.map((c) => (
                <th key={c} scope="col" className="etiqueta etiqueta--neutra px-6 py-4">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {opciones.map((o) => (
              <tr
                key={o.nombre}
                className={cn("border-b border-line align-top last:border-b-0", o.nuvvora && "bg-brand-light")}
              >
                <th
                  scope="row"
                  className={cn(
                    "px-6 py-5 font-semibold",
                    o.nuvvora ? "border-l-2 border-brand text-brand-dark" : "text-ink"
                  )}
                >
                  {o.nombre}
                </th>
                {o.celdas.map((celda, i) => (
                  <td key={i} className="px-6 py-5">
                    <ContenidoCelda celda={celda} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      {/* Celular: cuatro tarjetas */}
      <ul className="grid gap-4 md:hidden">
        {opciones.map((o) => (
          <li key={o.nombre}>
            <Reveal className={cn("tarjeta p-6", o.nuvvora && "border-brand bg-brand-light")}>
              <h3 className={cn(o.nuvvora && "text-brand-dark")}>{o.nombre}</h3>
              <dl className="mt-5 space-y-4">
                {columnas.map((c, i) => (
                  <div key={c}>
                    <dt className="etiqueta etiqueta--neutra">{c}</dt>
                    <dd className="mt-1">
                      <ContenidoCelda celda={o.celdas[i]} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Explicación de la puesta en marcha */}
      <Reveal className="mx-auto mt-8 max-w-3xl text-center md:mt-10">
        <h3>¿Para qué es la puesta en marcha?</h3>
        <p className="parrafo texto-secundario mx-auto mt-3">
          Cubre los costos de infraestructura mientras construimos tu sistema: desde el primer día está activo y visible
          en un servidor, aunque todavía no pagues la cuota mensual. Y nos asegura no trabajar gratis ni perder tiempo y
          dinero si el desarrollo se frena a mitad de camino.
        </p>
      </Reveal>
    </Section>
  );
};
