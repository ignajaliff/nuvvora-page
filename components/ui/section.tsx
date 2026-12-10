"use client";

// Piezas compartidas del sistema visual. Los estilos están en app/globals.css y los valores en app/tokens.css.

import type { ComponentType, ReactNode, SVGProps } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { WHATSAPP_DEMO_URL } from "@/lib/site";

/** Sección con el aire del sistema. `alt` usa el fondo gris alternado. */
export function Section({
  id,
  alt = false,
  labelledBy,
  className,
  children,
}: {
  id?: string;
  alt?: boolean;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("seccion", alt && "seccion--alt", className)}>
      <div className="contenedor">{children}</div>
    </section>
  );
}

export function SectionTitle({ id, title, className }: { id?: string; title: ReactNode; className?: string }) {
  return (
    <Reveal className={cn("mx-auto mb-10 max-w-3xl text-center md:mb-14", className)}>
      <h2 id={id}>{title}</h2>
    </Reveal>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Ícono azul en una caja blanca. */
export function IconoCaja({
  icon: Icon,
  className,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
}) {
  return (
    <span className={cn("icono-caja", className)}>
      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}

/** Tilde en el color de marca. */
export function Tilde({ className }: { className?: string }) {
  return <Check className={cn("h-5 w-5 flex-shrink-0 text-brand", className)} strokeWidth={2.5} aria-hidden="true" />;
}

// Los nombres van completos para que Tailwind no descarte estas clases al compilar.
const tamanos = { chico: "boton--chico", grande: "boton--grande" } as const;
const variantes = { principal: "boton--principal", luz: "boton--luz", azul: "boton--azul" } as const;

/** Botón principal: siempre abre el WhatsApp configurado en lib/site.ts.
    `variante`: oscuro (por defecto), luz azul (cabecera) o azul sólido (cierre). */
export function WhatsAppButton({
  children,
  size,
  variante = "principal",
  className,
}: {
  children: ReactNode;
  size?: "chico" | "grande";
  variante?: "principal" | "luz" | "azul";
  className?: string;
}) {
  return (
    <a
      href={WHATSAPP_DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("boton", variantes[variante], size && tamanos[size], className)}
    >
      {children}
    </a>
  );
}
