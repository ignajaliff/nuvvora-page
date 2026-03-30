import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Caso de Éxito: Filari | Nuvvora',
  description: 'Gestión de proyectos inmobiliarios por Nuvvora para Filari en Chile.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
