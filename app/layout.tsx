import type { Metadata } from 'next'
import { Anton, IBM_Plex_Mono, Inter } from 'next/font/google'
import './tokens.css'
import './globals.css'

// Tipografía del sistema (Google Fonts). Expone la variable que usa app/tokens.css.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
// Solo para las comillas grandes de las citas de clientes (trazo cuadrado).
const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton', display: 'swap' })
// Solo para el rótulo de la fila de clientes, debajo de la cabecera.
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: '500', variable: '--font-plex-mono', display: 'swap' })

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
    <html lang="es" className={`${inter.variable} ${anton.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
