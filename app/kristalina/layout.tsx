import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Caso de Éxito: Kristalina | Nuvvora',
  description: 'Automatización de membresías y facturación por Nuvvora para Kristalina en Chile.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
