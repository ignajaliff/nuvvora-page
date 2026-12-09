// Datos compartidos del sitio: contacto, navegación y videos de casos.

export const WHATSAPP_NUMBER = "5492615754512";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
/** Enlace de WhatsApp con un mensaje precargado. */
export const whatsappConMensaje = (mensaje: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(mensaje)}`;

export const WHATSAPP_DEMO_URL = whatsappConMensaje(
  "Hola! Quiero agendar una demo para ver cómo resolver la operación de mi negocio."
);

export const NAV_ITEMS = [
  { label: "Inicio", id: "inicio" },
  { label: "Casos", id: "casos" },
  { label: "Cómo funciona", id: "como-funciona" },
  { label: "Precios", id: "precios" },
  { label: "Preguntas", id: "preguntas" },
] as const;

export type CaseVideo = {
  /** Archivo dentro de /public (por ejemplo "/videos/aconcagua.mp4") o enlace de YouTube o Vimeo. */
  src: string;
  orientation: "horizontal" | "vertical";
  /** Imagen de portada opcional. Si falta, se usa la imagen fija con el resultado. */
  poster?: string;
};

// Mientras un video esté en null, la tarjeta muestra la imagen fija con el resultado.
export const CASE_VIDEOS: Record<"aconcagua" | "rodeo" | "filari", CaseVideo | null> = {
  // [COMPLETAR: archivo o enlace del video de Aconcagua]
  aconcagua: null,
  // [COMPLETAR: archivo o enlace del video de Pinturería Rodeo]
  rodeo: null,
  // [COMPLETAR: archivo o enlace del video de Filari]
  filari: null,
};
