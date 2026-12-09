import type { ReactNode } from "react";

/** Marcador visible de un dato pendiente. Buscá "<Completar" para encontrarlos todos. */
export function Completar({ children }: { children: ReactNode }) {
  return (
    <span
      data-completar
      className="whitespace-nowrap rounded-tag border border-dashed border-error px-1.5 py-0.5 font-mono text-[0.9em] font-medium text-error"
    >
      [{children}]
    </span>
  );
}
