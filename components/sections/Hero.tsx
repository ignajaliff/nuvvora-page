"use client";

// Cabecera: texto a la izquierda y la factura de ejemplo a la derecha; debajo, la fila de clientes.

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Reveal, WhatsAppButton } from "@/components/ui/section";

const beneficios = [
  {
    titulo: "Menos costos",
    texto: "Automatizás las tareas manuales y tu equipo hace más con la misma gente.",
  },
  {
    titulo: "Más ingresos",
    texto: "Respondés más rápido, cometés menos errores y no se te escapan oportunidades.",
  },
  {
    titulo: "Crecés sin desorden",
    texto: "Sumás gente, locales o procesos, y el sistema crece con tu empresa.",
  },
];

// Cada fila: cuándo, título y línea chica (los dos opcionales) y monto.
// La fila resaltada con la luz azul es la Semana 3, cuando el sistema ya funciona. Los montos en cero se muestran en gris
// (salvo en la fila resaltada, que va en blanco).
const SIN_COSTO = "0,00 USD";
const filasFactura: { cuando: string; titulo?: string; detalle?: string; monto: string; destacada?: boolean }[] = [
  { cuando: "Antes de empezar", detalle: "Charla, reconocimiento y demo con tu problema", monto: SIN_COSTO },
  {
    cuando: "Semana 1",
    titulo: "Consultoría: ordenamos tus procesos",
    detalle: "Reunión con vos y tu equipo",
    monto: SIN_COSTO,
  },
  {
    cuando: "Semana 2",
    titulo: "Desarrollo y puesta en marcha",
    detalle: "Construcción, carga de tus datos y capacitación",
    monto: "600,00 USD",
  },
  {
    cuando: "Semana 3",
    titulo: "Ya tenés tu sistema operativo con tu equipo usándolo",
    monto: SIN_COSTO,
    destacada: true,
  },
  {
    cuando: "Desde el segundo mes",
    titulo: "Cuota mensual",
    detalle: "Servidor, soporte y ajustes incluidos",
    monto: "350,00 USD",
  },
];

// Logos de clientes en gris. El filtro depende de cómo viene cada archivo:
const SILUETA = "brightness-0 opacity-50"; // fondo transparente: se pasa a silueta gris
const GRISES = "grayscale opacity-60"; // fondo blanco: se pasa a escala de grises
// La altura de cada logo compensa el margen propio del archivo, para que todos se lean parecido.
const clientes = [
  { nombre: "Aconcagua", logo: "/images/aconcagua_logo.png", ancho: 490, alto: 131, clase: cn("h-7", SILUETA) },
  { nombre: "Filari", logo: "/images/filari_logo.png", ancho: 3158, alto: 1748, clase: cn("h-9", GRISES) },
  // Rodeo es un recuadro con letras blancas: en gris sigue siendo un recuadro.
  { nombre: "Pinturería Rodeo", logo: "/images/rodeo_logo.png", ancho: 2535, alto: 1099, clase: "h-8 grayscale opacity-50" },
  { nombre: "Kristalina", logo: "/images/kristalina_logo.png", ancho: 1443, alto: 436, clase: cn("h-7", GRISES) },
  { nombre: "Lash House", logo: "/images/lashhouse_logo.png", ancho: 500, alto: 500, clase: cn("h-16", SILUETA) },
  { nombre: "Eccotap", logo: "/images/eccotap_logo.png", ancho: 1992, alto: 620, clase: cn("h-7", SILUETA) },
  { nombre: "Pragma Controllers", logo: "/images/pragmacontrollers_logo.png", ancho: 790, alto: 300, clase: cn("h-10", SILUETA) },
  { nombre: "Zimiento", logo: "/images/zimiento_logo.png", ancho: 500, alto: 500, clase: cn("h-14", SILUETA) },
  { nombre: "Hell's Burger", logo: "/images/hells_logo.png", ancho: 1258, alto: 722, clase: cn("h-10", SILUETA) },
  { nombre: "Full Box", logo: "/images/fullbox_logo.png", ancho: 1200, alto: 827, clase: cn("h-11", SILUETA) },
  { nombre: "La Vid Club", logo: "/images/clubvid_logo.png", ancho: 1200, alto: 600, clase: cn("h-12", SILUETA) },
];

/** Factura de ejemplo: tarjeta oscura, montos a la derecha y la Semana 3 con luz azul.
    En celular va más compacta para que la etiqueta, el título y la factura entren en la primera pantalla. */
function Factura() {
  return (
    <div className="tarjeta tarjeta--oscura w-full px-[18px] pb-4 pt-[18px] md:p-[30px]">
      {/* En pantallas de menos de 360 px no entran lado a lado: ahí la etiqueta baja de línea. */}
      <div className="flex flex-wrap items-center justify-between gap-2 min-[360px]:flex-nowrap md:gap-3">
        <h2 className="whitespace-nowrap text-[15px] font-medium leading-snug md:text-[19px]">
          Tus primeras <span className="cifra-doto align-[-0.08em] text-[1.35em]">5</span> facturas
        </h2>
        <p className="etiqueta etiqueta--fondo flex-shrink-0 whitespace-nowrap px-1.5 text-[10px] md:px-2 md:text-label">
          Modelo Nuvvora
        </p>
      </div>

      {/* La lista sobresale un poco del texto para que el fondo de la fila resaltada tenga aire a los costados.
          La primera y la última línea son más marcadas que las intermedias. La fila resaltada y la siguiente
          no muestran línea pegada a la luz azul. */}
      <ol className="-mx-3 mt-3.5 divide-y divide-white/[.07] border-y border-white/[.14] md:-mx-[18px] md:mt-6">
        {filasFactura.map((f, i) => (
          <li
            key={f.cuando}
            className={cn(
              "flex items-center justify-between gap-3 px-3 py-[9px] md:px-[18px] md:py-4 lg:gap-4",
              f.destacada && "rounded-[6px] bg-luz-azul text-white shadow-luz",
              (f.destacada || filasFactura[i - 1]?.destacada) && "!border-transparent"
            )}
          >
            <div className="min-w-0">
              {/* Mismo color y grosor que el título de la factura */}
              <p
                className={cn(
                  "text-[13px] font-medium leading-[1.35] md:text-[14px]",
                  f.destacada ? "text-white" : "text-oscuro-texto"
                )}
              >
                {f.cuando}
              </p>
              {f.titulo && (
                <p
                  className={cn(
                    "mt-0.5 text-[13px] leading-[1.35] md:text-[14px] lg:mt-1",
                    f.destacada ? "text-white" : "text-oscuro-texto"
                  )}
                >
                  {f.titulo}
                </p>
              )}
              {f.detalle && (
                <p
                  className={cn(
                    "mt-0.5 text-[11.5px] leading-[1.35] md:text-[13px] lg:mt-1",
                    f.destacada ? "text-white/85" : "text-oscuro-texto-2"
                  )}
                >
                  {f.detalle}
                </p>
              )}
            </div>
            <p
              className={cn(
                "cifra flex-shrink-0 whitespace-nowrap text-right text-[18px] leading-none md:text-[24px]",
                f.destacada ? "text-white" : f.monto === SIN_COSTO ? "text-oscuro-texto-2" : "text-oscuro-texto"
              )}
            >
              {f.monto}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-3 text-[12px] leading-relaxed text-oscuro-texto-2 md:mt-5">
        Si tu primer módulo no está funcionando en 3 semanas, te devolvemos la puesta en marcha.
      </p>
    </div>
  );
}

export const Hero = () => {
  return (
    <>
      <section id="inicio" className="bg-surface" style={{ scrollMarginTop: "var(--nav-height)" }}>
        {/* En celular y tablet la columna de texto se disuelve (contents) y el orden se arma con order-*:
            etiqueta, título y factura en la primera pantalla; después beneficios, bajada y botones.
            En escritorio queda texto a la izquierda y factura a la derecha. */}
        <div className="contenedor grid items-center gap-0 pb-section pt-4 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Columna izquierda: texto */}
          <div className="contents lg:block">
            <p className="etiqueta etiqueta--chip order-1 justify-self-start lg:order-none">
              Para dueños que quieren crecer sin estar en todo
            </p>

            <h1 className="order-2 mt-3.5 md:mt-5 lg:order-none">Tu sistema a medida, sin pagar el desarrollo</h1>

            <p className="parrafo texto-secundario order-5 mt-5 md:mt-6 lg:order-none">
              Sin pagar el desarrollo y sin tarifas por hora. Una puesta en marcha única y después una cuota mensual
              con desarrollo, servidor, soporte y ajustes incluidos.
            </p>

            {/* En celular la línea del primer beneficio va en negro. */}
            <ul className="order-4 mt-9 grid gap-x-6 gap-y-5 sm:grid-cols-3 lg:order-none">
              {beneficios.map((b) => (
                <li key={b.titulo} className="border-t border-line-strong pt-4 first:border-ink lg:first:border-line-strong">
                  <h3 className="text-[18px] text-brand">{b.titulo}</h3>
                  <p className="texto-chico texto-secundario mt-1.5">{b.texto}</p>
                </li>
              ))}
            </ul>

            <div className="order-6 mt-8 flex flex-col gap-3 sm:flex-row md:mt-10 lg:order-none">
              {/* El botón para pedir la demo lleva la misma luz azul que la Semana 3 de la factura. */}
              {/* En celular lleva menos margen interno para que el texto entre en una sola línea. */}
              <WhatsAppButton variante="luz" className="px-3 text-[15px] sm:px-6 sm:text-[16px]">
                Quiero ver una demo con mi problema
              </WhatsAppButton>
              <a href="#precios" className="boton boton--secundario">
                Ver el modelo de precios
              </a>
            </div>
          </div>

          {/* Columna derecha: factura de ejemplo */}
          <Reveal delay={0.1} className="order-3 mx-auto mt-[18px] w-full max-w-md lg:order-none lg:mt-0 lg:max-w-none">
            <Factura />
          </Reveal>
        </div>
      </section>

      {/* Fila de clientes: franja blanca a todo el ancho de la pantalla, con una línea fina arriba y abajo
          (sin líneas a los costados).
          En celular el rótulo va arriba. Los logos pasan uno detrás de otro (estilos en app/globals.css). */}
      <div className="border-y border-ink-soft bg-white">
        <div className="contenedor">
          <div className="flex flex-col items-center gap-4 py-5 lg:flex-row lg:gap-12">
            {/* En celular el rótulo puede ocupar dos líneas; en escritorio va en una sola. */}
            <p className="flex-shrink-0 text-center font-rotulo text-[12px] font-medium uppercase tracking-[0.02em] text-ink-soft lg:whitespace-nowrap lg:text-left">
              Empresas que hoy trabajan sobre un sistema Nuvvora
            </p>
            <div className="carrusel-clientes w-full min-w-0 flex-1 overflow-hidden">
              {/* La lista va dos veces para que la vuelta empalme; la copia se oculta a los lectores de pantalla. */}
              <ul aria-label="Clientes" className="carrusel-clientes__lista flex w-max items-center">
                {[...clientes, ...clientes].map((c, i) => (
                  <li
                    key={`${c.nombre}-${i}`}
                    aria-hidden={i >= clientes.length ? true : undefined}
                    className="flex h-16 flex-shrink-0 items-center px-6 md:px-9"
                  >
                    <Image
                      src={c.logo}
                      alt={i >= clientes.length ? "" : c.nombre}
                      width={c.ancho}
                      height={c.alto}
                      // Se cargan de entrada: con carga diferida, los que entran desde el costado aparecían vacíos.
                      loading="eager"
                      className={cn("w-auto max-w-none", c.clase)}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
