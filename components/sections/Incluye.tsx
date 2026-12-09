"use client";

import {
  DatabaseBackup,
  GraduationCap,
  MessageCircle,
  MonitorSmartphone,
  Server,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { IconoCaja, Reveal, Section, SectionTitle } from "@/components/ui/section";

const incluye = [
  { icon: Server, texto: "Servidor, base de datos y dominio" },
  { icon: DatabaseBackup, texto: "Copias de seguridad automáticas" },
  { icon: MonitorSmartphone, texto: "Una pantalla para cada persona y un panel para vos" },
  { icon: SlidersHorizontal, texto: "Ajustes ilimitados sobre lo que ya está hecho" },
  { icon: GraduationCap, texto: "Capacitación: videos, guías y una reunión con tu equipo" },
  { icon: MessageCircle, texto: "Línea directa por WhatsApp con quien construyó tu sistema" },
  { icon: Users, texto: "Hasta 300 usuarios. No cobramos por usuario" },
];

export const Incluye = () => {
  return (
    <Section labelledBy="incluye-titulo">
      <SectionTitle
        id="incluye-titulo"
        title={
          <>
            {/* La parte azul no se corta en dos líneas (salvo en pantallas muy angostas). */}
            Una sola cuota, <span className="text-brand sm:whitespace-nowrap">todo lo que tu sistema necesita</span>
          </>
        }
      />

      <ul className="flex flex-wrap justify-center gap-4">
        {incluye.map(({ icon, texto }, i) => (
          <li key={texto} className="w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.67rem)]">
            <Reveal delay={i * 0.04} className="tarjeta flex h-full items-center gap-4 p-5 md:p-6">
              <IconoCaja icon={icon} />
              <p className="enfasis">{texto}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
};
