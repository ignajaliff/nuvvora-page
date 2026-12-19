"use client";

// Casos: dos destacados uno debajo del otro, sin marco ni separadores (información de un lado y video del
// sistema del otro, en proporción 16:9) y el resto en tarjetas chicas.

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { CASE_VIDEOS, type CaseVideo } from "@/lib/site";
import { Reveal, Section, SectionTitle } from "@/components/ui/section";

type Persona = { nombre: string; rol: string; foto: string | null };

// Todas las tarjetas siguen el mismo orden: logo, país, título del sistema, qué hace el sistema y la persona.
// Las destacadas suman además la cita del cliente.
type CasoDestacado = {
  id: string;
  empresa: string;
  logo: string | null;
  logoFondoOscuro?: boolean;
  pais: string;
  titulo: string;
  sistema: string;
  cita: string;
  persona: Persona;
  href: string | null;
  /** En escritorio, el video va a la izquierda y la información a la derecha. */
  invertido?: boolean;
  video: CaseVideo | null;
  /** Lo que se muestra en el espacio del video mientras no exista: una captura del sistema o el resultado en grande. */
  respaldo: { captura: string } | { antes: string; ahora: string };
};

type CasoChico = {
  empresa: string;
  logo: string | null;
  logoCuadrado?: boolean;
  pais: string;
  titulo: string;
  sistema: string;
  persona: Persona;
  href: string | null;
};

// Citas ya publicadas en el sitio. Lo que hace cada sistema sale de su página de detalle.
const destacados: CasoDestacado[] = [
  {
    id: "aconcagua",
    empresa: "Aconcagua",
    // Logo del proyecto de Aconcagua: tiene letras blancas, por eso va sobre fondo oscuro.
    logo: "/images/aconcagua_logo.png",
    logoFondoOscuro: true,
    pais: "Argentina",
    titulo: "Gestión de personal y operaciones",
    sistema:
      "Gestión total desde el celular: uniformes, sueldos, pedidos, empleados y cronogramas. Cada empleado entra con su propio acceso y ve sus horarios y las tareas que le tocan.",
    cita: "Un proceso que antes nos llevaba horas hoy se resuelve en minutos, con todo centralizado en el sistema.",
    persona: { nombre: "Sergio López", rol: "CEO & Fundador", foto: "/images/pintureria.avif" },
    href: null,
    video: CASE_VIDEOS.aconcagua,
    respaldo: { antes: "2 días", ahora: "1 hora" },
  },
  {
    id: "filari",
    empresa: "Filari",
    logo: "/images/filari_logo.png",
    pais: "Chile",
    titulo: "Gestión de proyectos inmobiliarios",
    sistema:
      "Constructoras, inspectores y clientes trabajan en una sola plataforma: planos y documentos con control de versiones, registro de instrucciones técnicas y un panel de avance de obra adaptado a lo que necesita ver cada uno.",
    cita: "Hoy gestionamos todos nuestros proyectos en un solo sistema, con control total y trazabilidad real.",
    persona: { nombre: "Rodrigo Estay", rol: "CEO & Fundador", foto: "/images/filari-photo.jpeg" },
    href: "/filari",
    invertido: true,
    video: CASE_VIDEOS.filari,
    respaldo: { captura: "/images/dashboardfilari.png" },
  },
];

const chicos: CasoChico[] = [
  {
    empresa: "Pinturería Rodeo",
    logo: "/images/rodeo_logo.png",
    pais: "Argentina",
    titulo: "Gestión completa de pinturerías",
    sistema:
      "Stock, precios y presupuestos de todas las sucursales en un solo lugar: los precios se actualizan en todas a la vez, el stock bajo avisa solo y cada presupuesto sale en PDF en segundos.",
    persona: { nombre: "Leo Oscar Herrera", rol: "CEO & Fundador", foto: "/images/pintureria.avif" },
    href: "/pintureria-rodeo",
  },
  {
    empresa: "Kristalina",
    logo: "/images/kristalina_logo.png",
    pais: "Chile",
    titulo: "Membresías y facturación automatizada",
    sistema:
      "La cotización llega al cliente en menos de 20 segundos, el contrato se envía solo al confirmar y las facturas salen automáticamente cada mes.",
    persona: { nombre: "Eduardo Porro", rol: "CEO & Fundador", foto: "/images/cliente-photo.png" },
    href: "/kristalina",
  },
  {
    empresa: "Lash House",
    logo: "/images/lashhouse_logo.png",
    logoCuadrado: true,
    pais: "Italia",
    titulo: "Reservas online y gestión integral",
    sistema:
      "Las clientas reservan online a cualquier hora, y la agenda, las operadoras y los pagos quedan organizados en un solo sistema.",
    // Retrato del hero de la landing de Lash House, recortado.
    persona: { nombre: "Samantha Scarinci", rol: "CEO", foto: "/images/lashhouse-equipo.jpg" },
    href: null,
  },
  {
    empresa: "Wesley",
    logo: "/images/wesley_logo.png",
    logoCuadrado: true,
    pais: "Italia",
    titulo: "Gestión y monetización para marca personal",
    sistema:
      "Los contactos de la landing entran solos y se siguen hasta ser clientes, con servicios, pagos, contabilidad e impuestos en el mismo lugar.",
    persona: { nombre: "Wesley Caicedo", rol: "CEO & Fundador", foto: "/images/wesley.jpg" },
    href: "/wesley",
  },
];

function embedUrl(src: string): string | null {
  const youtube = src.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`;
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  return null;
}

/** Foto de la persona o, si no hay, sus iniciales. */
function Avatar({ persona }: { persona: Persona }) {
  return persona.foto ? (
    <Image
      src={persona.foto}
      alt={persona.nombre}
      width={44}
      height={44}
      className="h-11 w-11 flex-shrink-0 rounded-icono border border-line object-cover"
    />
  ) : (
    <span
      aria-hidden="true"
      className="etiqueta flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-icono bg-gris"
    >
      {persona.nombre
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")}
    </span>
  );
}

function Firma({ persona }: { persona: Persona }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar persona={persona} />
      <div>
        <p className="texto-chico enfasis">{persona.nombre}</p>
        <p className="etiqueta etiqueta--neutra">{persona.rol}</p>
      </div>
    </div>
  );
}

function Logo({
  empresa,
  logo,
  cuadrado = false,
  fondoOscuro = false,
}: {
  empresa: string;
  logo: string | null;
  cuadrado?: boolean;
  /** Para logos con letras blancas, que no se ven sobre la tarjeta blanca. */
  fondoOscuro?: boolean;
}) {
  return (
    <div className="flex h-10 items-center">
      {logo && fondoOscuro ? (
        <span className="flex h-10 items-center rounded-tag bg-ink px-1.5">
          <Image src={logo} alt={empresa} width={160} height={43} className="h-10 w-auto max-w-[170px] object-contain" />
        </span>
      ) : logo ? (
        <Image
          src={logo}
          alt={empresa}
          width={160}
          height={80}
          // Los logos cuadrados traen mucho margen propio: se agrandan para que se lean igual que los apaisados.
          className={cn("w-auto object-contain object-left", cuadrado ? "-ml-2 h-16" : "h-10 max-w-[160px]")}
        />
      ) : (
        <span className="font-heading text-h3 font-semibold text-ink">{empresa}</span>
      )}
    </div>
  );
}

/** Comillas de apertura de las citas, dentro del texto, en Doto (puntos): el glifo es chico, así que se escala
 * para que tenga la altura visual de las letras de la cita, sin cambiar el interlineado. */
function Comillas() {
  return (
    <span aria-hidden="true" className="relative top-[0.32em] mr-1 select-none font-doto font-black text-[1.9em] leading-[0] text-brand">
      “
    </span>
  );
}

function BotonDetalle({ href, empresa }: { href: string; empresa: string }) {
  return (
    <Link href={href} className="boton boton--principal boton--chico flex-shrink-0 whitespace-nowrap" aria-label={`Ver el detalle del caso ${empresa}`}>
      Ver detalle
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

/**
 * Video propio del sistema. Se reproduce en bucle mientras está en pantalla y se detiene al salir, para no
 * gastar batería ni datos. Sin sonido (así el navegador lo deja arrancar solo) y sin controles: no se puede pausar,
 * agrandar ni abrir en ventana flotante.
 */
function VideoEnBucle({ video, empresa, className }: { video: CaseVideo; empresa: string; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // React no siempre aplica `muted` al hidratar; sin esto el navegador bloquea la reproducción automática.
    el.muted = true;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 }
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return (
    <div className={className}>
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
        aria-label={`Video del sistema de ${empresa}`}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

/** Espacio del video. Mientras no haya video muestra una captura del sistema o el resultado en grande. */
function EspacioVideo({ caso, className }: { caso: CasoDestacado; className?: string }) {
  const [reproduciendo, setReproduciendo] = useState(false);
  const { video, respaldo, empresa, titulo } = caso;
  const caja = cn(
    "relative w-full overflow-hidden bg-gris",
    video?.orientation === "vertical" ? "aspect-[4/5]" : "aspect-video",
    // Siempre en proporción de video (16:9) para que un video rectangular entre sin recortes.
    className
  );

  const fondo =
    "captura" in respaldo ? (
      <Image
        src={video?.poster ?? respaldo.captura}
        alt={`Captura del sistema de ${empresa}`}
        fill
        sizes="(min-width: 1024px) 700px, 100vw"
        className="object-cover object-left-top"
      />
    ) : (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-oscuro p-6 text-center text-white">
        <p className="font-mono text-[18px] leading-none text-white/60 line-through decoration-white/40 decoration-1 md:text-[22px]">
          {respaldo.antes}
        </p>
        <ArrowDown className="h-5 w-5 text-white/50" aria-hidden="true" />
        <p className="cifra-doto text-[48px] sm:text-[64px]">{respaldo.ahora}</p>
      </div>
    );

  if (!video) {
    return (
      <div className={caja} role={"captura" in respaldo ? undefined : "img"} aria-label={"captura" in respaldo ? undefined : titulo}>
        {fondo}
      </div>
    );
  }

  const embed = embedUrl(video.src);

  // Archivo propio (en /public): se reproduce solo, en bucle, sin sonido y sin controles.
  if (!embed) {
    return <VideoEnBucle video={video} empresa={empresa} className={caja} />;
  }

  if (reproduciendo) {
    return (
      <div className={caja}>
        <iframe
          src={embed}
          title={`Video del sistema de ${empresa}`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setReproduciendo(true)}
      aria-label={`Reproducir el video del sistema de ${empresa}`}
      className={cn(caja, "group block")}
    >
      {fondo}
      <span className="absolute inset-x-0 bottom-4 flex justify-center">
        <span className="boton boton--principal boton--chico">
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          Ver video
        </span>
      </span>
    </button>
  );
}

export const Casos = () => {
  return (
    <Section id="casos" labelledBy="casos-titulo">
      <SectionTitle id="casos-titulo" title="Lo que cambió en empresas como la tuya" />

      {/* Destacados: uno debajo del otro, separados solo por espacio */}
      <div className="grid gap-16 md:gap-24">
        {destacados.map((c) => (
          <Reveal key={c.id}>
            <article
              className={cn(
                "grid gap-8 lg:items-center lg:gap-12",
                c.invertido ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-[0.8fr_1.2fr]"
              )}
            >
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-4">
                  <Logo empresa={c.empresa} logo={c.logo} fondoOscuro={c.logoFondoOscuro} />
                  <p className="etiqueta etiqueta--fondo etiqueta--neutra">{c.pais}</p>
                </div>
                <h3 className="mt-5 text-[24px] text-brand md:text-[28px]">{c.titulo}</h3>
                <p className="mt-3 text-ink">{c.sistema}</p>
                <blockquote className="mt-6 text-ink">
                  <p>
                    <Comillas />
                    {c.cita}
                  </p>
                </blockquote>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <Firma persona={c.persona} />
                  {c.href && <BotonDetalle href={c.href} empresa={c.empresa} />}
                </div>
              </div>
              {/* En celular y tablet el video (o la captura) va arriba, a todo el ancho de la pantalla: el margen
                  negativo y el ancho extra son exactamente el margen lateral del contenedor, así no aparece barra horizontal. */}
              <EspacioVideo
                caso={c}
                className={cn(
                  "order-first -mx-[var(--container-padding)] w-[calc(100%+2*var(--container-padding))] rounded-none lg:mx-0 lg:w-full lg:rounded-card-lg",
                  c.invertido ? "lg:order-first" : "lg:order-none"
                )}
              />
            </article>
          </Reveal>
        ))}
      </div>

      {/* Resto de los casos */}
      <ul className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {chicos.map((c, i) => (
          <li key={c.empresa}>
            <Reveal delay={i * 0.08} className="tarjeta tarjeta--blanca flex h-full flex-col p-6 md:p-8">
              <div className="flex items-center gap-3">
                <Logo empresa={c.empresa} logo={c.logo} cuadrado={c.logoCuadrado} />
                <p className="etiqueta etiqueta--neutra">{c.pais}</p>
              </div>
              <h3 className="mt-5 text-brand">{c.titulo}</h3>
              <p className="mt-3 flex-1 text-ink">{c.sistema}</p>
              <div className="mt-6">
                <Firma persona={c.persona} />
              </div>
              {/* El botón va debajo de la firma. Si el caso no tiene detalle se reserva el mismo alto,
                  para que las firmas queden alineadas entre tarjetas. */}
              <div className="mt-5">
                {c.href ? (
                  <BotonDetalle href={c.href} empresa={c.empresa} />
                ) : (
                  <span aria-hidden="true" className="boton boton--chico invisible">
                    Ver detalle
                  </span>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
};
