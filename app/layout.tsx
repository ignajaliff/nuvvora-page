import type { Metadata } from 'next'
// Geist y Geist Mono: exponen --font-geist-sans y --font-geist-mono, que usa app/tokens.css.
// Vienen del paquete `geist` porque Next 14.0.0 no las trae en next/font/google.
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
// Doto (tipografía de puntos), solo para las cifras destacadas. Da la familia "Doto" que usa app/tokens.css.
import '@fontsource/doto/900.css'
import './tokens.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nuvvora — Tu negocio funcionando, aunque vos no estés encima',
  description:
    'Armamos el sistema de tu empresa a medida, sin cobrarte el desarrollo. Desde 350 USD al mes, con desarrollo, servidor, soporte y ajustes incluidos.',
  icons: {
    icon: '/images/iconnuvv.png',
    shortcut: '/images/iconnuvv.png',
    apple: '/images/iconnuvv.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
