import * as React from "react"

import { cn } from "@/lib/utils"

// Etiqueta del sistema visual: IBM Plex Mono, mayúsculas, color de marca sobre fondo muy claro.
// Se mantiene la propiedad `variant` para no romper los usos existentes.
export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline"
}

function Badge({ className, variant: _variant, ...props }: BadgeProps) {
  return <div className={cn("etiqueta etiqueta--fondo", className)} {...props} />
}

export { Badge }
