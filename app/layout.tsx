import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Nuvvora - Agencia de Software',
  description: 'Desarrollamos soluciones de software innovadoras para tu empresa',
  // ICONOS: pega aquí las rutas de tus imágenes en public/images
  // Ejemplos:
  //   icon: '/images/favicon-32.png'
  //   apple: '/images/apple-icon-180.png'
  icons: {
    icon: '/images/iconnuvv.png', // reemplaza por tu archivo en public/images
    shortcut: '/images/iconnuvv.png',
    apple: '/images/iconnuvv.png', // opcional (recomendado 180x180)
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

