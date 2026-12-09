import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { NAV_ITEMS, WHATSAPP_DEMO_URL, WHATSAPP_NUMBER } from "@/lib/site";

export const Footer = () => {
  return (
    <footer className="border-t border-line bg-surface-alt py-14 md:py-20">
      <div className="contenedor">
        <div className="grid gap-10 md:grid-cols-4 md:gap-12">
          <div className="md:col-span-2">
            <h3>Nuvvora</h3>
            <p className="texto-secundario mt-3 max-w-sm">
              Consultoría y desarrollo de sistemas a medida, por una mensualidad.
            </p>
          </div>
          <div>
            <h4 className="etiqueta etiqueta--neutra mb-4">Navegación</h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`/#${item.id}`} className="texto-chico text-ink transition-colors hover:text-brand-dark">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="etiqueta etiqueta--neutra mb-4">Contacto</h4>
            <div className="space-y-3">
              <a
                href={WHATSAPP_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="texto-chico flex items-center gap-3 text-ink transition-colors hover:text-brand-dark"
              >
                <MessageCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="texto-chico flex items-center gap-3 text-ink transition-colors hover:text-brand-dark"
              >
                <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                +54 9 261 575 4512
              </a>
            </div>
          </div>
        </div>

        <div className="texto-chico texto-secundario mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 md:flex-row">
          <p>© {new Date().getFullYear()} Nuvvora. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <Link href="/privacidad" className="transition-colors hover:text-ink">
              Privacidad
            </Link>
            <Link href="/terminos" className="transition-colors hover:text-ink">
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
